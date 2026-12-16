export interface AuthUser {
  email: string;
  name: string;
  role: string;
}

export interface AuthSessionResult {
  authenticated: boolean;
  user?: AuthUser;
}

export interface LoginResult {
  ok: boolean;
  user?: AuthUser;
  error?: string;
}

export async function fetchAuthSession(): Promise<AuthSessionResult> {
  try {
    const response = await fetch('/api/auth/session', {
      method: 'GET',
      credentials: 'same-origin',
      cache: 'no-store',
    });
    if (!response.ok) {
      return { authenticated: false };
    }
    const data = (await response.json()) as AuthSessionResult;
    return {
      authenticated: Boolean(data.authenticated),
      user: data.user,
    };
  } catch {
    return { authenticated: false };
  }
}

export async function loginWithCredentials(
  email: string,
  password: string
): Promise<LoginResult> {
  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'same-origin',
      body: JSON.stringify({ email, password }),
    });

    const data = (await response.json().catch(() => ({}))) as {
      authenticated?: boolean;
      user?: AuthUser;
      error?: string;
    };

    if (!response.ok || !data.authenticated) {
      return {
        ok: false,
        error: data.error || 'Invalid email or password.',
      };
    }

    return {
      ok: true,
      user: data.user,
    };
  } catch {
    return {
      ok: false,
      error: 'Unable to reach authentication server. Please try again.',
    };
  }
}

export async function logoutSession(): Promise<void> {
  try {
    await fetch('/api/auth/logout', {
      method: 'POST',
      credentials: 'same-origin',
    });
  } catch {
    // Even if network fails, client will transition to /login
  }
}
