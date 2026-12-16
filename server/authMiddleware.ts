import crypto from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';
import type { Connect } from 'vite';

export const SESSION_COOKIE_NAME = 'fernwood_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24; // 24 hours

const PROTECTED_APP_PATHS = new Set([
  '/',
  '/dashboard',
  '/demand-analytics',
  '/demand-forecasting',
  '/restaurant-analytics',
  '/customer-analytics',
  '/delivery-analytics',
  '/reports',
  '/settings',
]);

export interface AuthEnvConfig {
  adminEmail: string;
  adminPassword: string;
  authSecret: string;
  isProduction: boolean;
}

interface SessionPayload {
  email: string;
  name: string;
  role: string;
  iat: number;
  exp: number;
}

function base64UrlEncode(input: string | Buffer): string {
  return Buffer.from(input)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

function base64UrlDecode(input: string): string {
  const padded = input.replace(/-/g, '+').replace(/_/g, '/');
  const padLength = (4 - (padded.length % 4)) % 4;
  return Buffer.from(padded + '='.repeat(padLength), 'base64').toString('utf8');
}

function safeStringEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) {
    // Compare against bufA to keep timing uniform
    crypto.timingSafeEqual(bufA, bufA);
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

function signSessionToken(payload: SessionPayload, secret: string): string {
  const encodedPayload = base64UrlEncode(JSON.stringify(payload));
  const signature = crypto
    .createHmac('sha256', secret)
    .update(encodedPayload)
    .digest();
  return `${encodedPayload}.${base64UrlEncode(signature)}`;
}

function verifySessionToken(
  token: string,
  secret: string
): SessionPayload | null {
  if (!token || !secret) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [encodedPayload, providedSig] = parts;
  if (!encodedPayload || !providedSig) return null;

  const expectedSig = base64UrlEncode(
    crypto.createHmac('sha256', secret).update(encodedPayload).digest()
  );

  if (!safeStringEqual(providedSig, expectedSig)) {
    return null;
  }

  try {
    const parsed = JSON.parse(base64UrlDecode(encodedPayload)) as SessionPayload;
    if (
      !parsed ||
      typeof parsed.email !== 'string' ||
      typeof parsed.exp !== 'number'
    ) {
      return null;
    }
    const nowSec = Math.floor(Date.now() / 1000);
    if (parsed.exp <= nowSec) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const cookies: Record<string, string> = {};
  if (!cookieHeader) return cookies;

  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) {
      cookies[key] = decodeURIComponent(val);
    }
  }
  return cookies;
}

function buildSessionCookie(
  value: string,
  maxAgeSeconds: number,
  isProduction: boolean
): string {
  const parts = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(value)}`,
    'HttpOnly',
    'SameSite=Lax',
    'Path=/',
    `Max-Age=${maxAgeSeconds}`,
  ];
  if (maxAgeSeconds <= 0) {
    parts.push('Expires=Thu, 01 Jan 1970 00:00:00 GMT');
  }
  if (isProduction) {
    parts.push('Secure');
  }
  return parts.join('; ');
}

function sendJson(
  res: ServerResponse,
  statusCode: number,
  body: Record<string, unknown>,
  extraHeaders?: Record<string, string | string[]>
) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  if (extraHeaders) {
    for (const [k, v] of Object.entries(extraHeaders)) {
      res.setHeader(k, v);
    }
  }
  res.end(JSON.stringify(body));
}

function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let totalSize = 0;

    req.on('data', (chunk: Buffer) => {
      totalSize += chunk.length;
      if (totalSize > 16 * 1024) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        const parsed = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
        resolve(parsed);
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });

    req.on('error', reject);
  });
}

function getAuthenticatedSession(
  req: IncomingMessage,
  config: AuthEnvConfig
): SessionPayload | null {
  const cookies = parseCookies(req.headers.cookie);
  const token = cookies[SESSION_COOKIE_NAME];
  if (!token) return null;
  return verifySessionToken(token, config.authSecret);
}

export function createAuthMiddleware(
  config: AuthEnvConfig
): Connect.NextHandleFunction {
  return async (req, res, next) => {
    const rawUrl = req.url ?? '/';
    const pathname = rawUrl.split('?')[0] ?? '/';
    const method = (req.method ?? 'GET').toUpperCase();

    // 1. POST /api/auth/login
    if (pathname === '/api/auth/login' && method === 'POST') {
      try {
        const body = await readJsonBody(req);
        const email = typeof body.email === 'string' ? body.email.trim() : '';
        const password = typeof body.password === 'string' ? body.password : '';

        if (!email || !password) {
          sendJson(res, 400, { error: 'Email and password are required.' });
          return;
        }

        if (!config.adminEmail || !config.adminPassword || !config.authSecret) {
          sendJson(res, 500, {
            error: 'Authentication is not configured on the server.',
          });
          return;
        }

        const emailMatches = safeStringEqual(
          email.toLowerCase(),
          config.adminEmail.trim().toLowerCase()
        );
        const passwordMatches = safeStringEqual(password, config.adminPassword);

        if (!emailMatches || !passwordMatches) {
          sendJson(res, 401, { error: 'Invalid email or password.' });
          return;
        }

        const nowSec = Math.floor(Date.now() / 1000);
        const payload: SessionPayload = {
          email: config.adminEmail.trim().toLowerCase(),
          name: 'Alex Rivera',
          role: 'Administrator',
          iat: nowSec,
          exp: nowSec + SESSION_TTL_SECONDS,
        };

        const token = signSessionToken(payload, config.authSecret);
        const cookie = buildSessionCookie(
          token,
          SESSION_TTL_SECONDS,
          config.isProduction
        );

        sendJson(
          res,
          200,
          {
            authenticated: true,
            user: {
              email: payload.email,
              name: payload.name,
              role: payload.role,
            },
          },
          { 'Set-Cookie': cookie }
        );
        return;
      } catch {
        sendJson(res, 400, { error: 'Invalid request payload.' });
        return;
      }
    }

    // 2. GET /api/auth/session
    if (pathname === '/api/auth/session' && method === 'GET') {
      const session = getAuthenticatedSession(req, config);
      if (!session) {
        sendJson(res, 401, { authenticated: false });
        return;
      }
      sendJson(res, 200, {
        authenticated: true,
        user: {
          email: session.email,
          name: session.name,
          role: session.role,
        },
      });
      return;
    }

    // 3. POST /api/auth/logout
    if (pathname === '/api/auth/logout' && method === 'POST') {
      const clearCookie = buildSessionCookie('', 0, config.isProduction);
      sendJson(
        res,
        200,
        { ok: true },
        { 'Set-Cookie': clearCookie }
      );
      return;
    }

    // 4. Server-side HTML route protection
    const acceptHeader = req.headers.accept ?? '';
    const isHtmlNavigation =
      method === 'GET' && acceptHeader.includes('text/html');

    if (isHtmlNavigation) {
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
      const session = getAuthenticatedSession(req, config);

      if (!session && PROTECTED_APP_PATHS.has(pathname)) {
        res.statusCode = 302;
        res.setHeader('Location', '/login');
        res.end();
        return;
      }

      if (session && pathname === '/login') {
        res.statusCode = 302;
        res.setHeader('Location', '/');
        res.end();
        return;
      }
    }

    next();
  };
}
