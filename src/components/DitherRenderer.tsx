import { useEffect, useRef } from 'react';

export interface DitherRendererProps {
  src: string;
  alt?: string;
  pixelSize?: number;
  pointerRadius?: number;
  focusScale?: number;
  revealColor?: boolean;
  darkColor?: string;
  lightColor?: string;
  className?: string;
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;

  void main() {
    v_uv = a_position * 0.5 + 0.5;
    v_uv.y = 1.0 - v_uv.y;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 v_uv;

  uniform sampler2D u_image;
  uniform vec2 u_resolution;
  uniform vec2 u_imageSize;
  uniform vec2 u_pointer;
  uniform float u_pointerRadius;
  uniform float u_pointerActive;
  uniform float u_pixelSize;
  uniform float u_focusScale;
  uniform float u_revealColor;
  uniform vec3 u_darkColor;
  uniform vec3 u_lightColor;
  uniform float u_time;

  float bayer2(vec2 a) {
    a = floor(a);
    return fract(a.x * 0.5 + a.y * a.y * 0.75);
  }

  float bayer8(vec2 a) {
    return bayer2(0.25 * a) * 0.0625 + bayer2(0.5 * a) * 0.25 + bayer2(a);
  }

  vec2 coverUv(vec2 screenUv, vec2 res, vec2 imgSize) {
    float screenAspect = res.x / max(res.y, 1.0);
    float imgAspect = imgSize.x / max(imgSize.y, 1.0);
    vec2 scale = vec2(1.0);
    if (screenAspect > imgAspect) {
      scale.y = imgAspect / screenAspect;
    } else {
      scale.x = screenAspect / imgAspect;
    }
    return (screenUv - 0.5) * scale + 0.5;
  }

  void main() {
    // Pixel coordinate in device pixels (top-left origin)
    vec2 fragPx = vec2(v_uv.x * u_resolution.x, v_uv.y * u_resolution.y);
    vec2 rel = fragPx - u_pointer;
    float dist = length(rel);

    float normDist = clamp(dist / max(u_pointerRadius, 1.0), 0.0, 1.0);
    float focusMask = (1.0 - smoothstep(0.0, 1.0, normDist)) * u_pointerActive;

    // Variable grid cell size creates the crisp concentric moire ripple ring around the loupe
    float localPixelSize = mix(u_pixelSize, u_pixelSize * u_focusScale, focusMask);
    localPixelSize = max(localPixelSize, 1.0);

    // Anchor outer grid to screen coordinates so background stays rock-steady,
    // and smoothly center the local grid on the pointer inside the loupe
    vec2 gridOrigin = u_pointer * focusMask;
    vec2 cell = floor((fragPx - gridOrigin) / localPixelSize);
    vec2 snappedPx = gridOrigin + (cell + 0.5) * localPixelSize;
    vec2 snappedScreenUv = clamp(snappedPx / u_resolution, 0.0, 1.0);
    vec2 imgUv = clamp(coverUv(snappedScreenUv, u_resolution, u_imageSize), 0.0, 1.0);

    vec3 texColor = texture2D(u_image, imgUv).rgb;
    float luma = dot(texColor, vec3(0.299, 0.587, 0.114));

    // Gentle subtle luminance drift for organic life without changing composition
    float threshold = bayer8(cell) + 0.0078125;
    float ditherBit = step(threshold, luma);

    vec3 duotone = mix(u_darkColor, u_lightColor, ditherBit);

    if (u_revealColor > 0.5 && focusMask > 0.001) {
      // Fine color dither inside the loupe matching the reference's painterly reveal
      vec3 fineColorDither = clamp(texColor + (threshold - 0.5) * 0.14, 0.0, 1.0);
      float colorBlend = smoothstep(0.05, 0.65, focusMask);
      vec3 result = mix(duotone, fineColorDither, colorBlend);
      gl_FragColor = vec4(result, 1.0);
    } else {
      gl_FragColor = vec4(duotone, 1.0);
    }
  }
`;

function hexToRgbNormalized(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim();
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const num = Number.parseInt(full, 16);
  if (Number.isNaN(num)) return [0, 0, 0];
  return [
    ((num >> 16) & 255) / 255,
    ((num >> 8) & 255) / 255,
    (num & 255) / 255,
  ];
}

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function DitherRenderer({
  src,
  alt = '',
  pixelSize = 4,
  pointerRadius = 200,
  focusScale = 0.35,
  revealColor = true,
  darkColor = '#0a0a0a',
  lightColor = '#f4f4f5',
  className = '',
}: DitherRendererProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      powerPreference: 'high-performance',
    });
    if (!gl) return;

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vert || !frag) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    gl.useProgram(program);

    const posBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPosition = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    // 1x1 dark placeholder pixel until image finishes decoding
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      1,
      1,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      new Uint8Array([10, 10, 10, 255])
    );

    const uniforms = {
      image: gl.getUniformLocation(program, 'u_image'),
      resolution: gl.getUniformLocation(program, 'u_resolution'),
      imageSize: gl.getUniformLocation(program, 'u_imageSize'),
      pointer: gl.getUniformLocation(program, 'u_pointer'),
      pointerRadius: gl.getUniformLocation(program, 'u_pointerRadius'),
      pointerActive: gl.getUniformLocation(program, 'u_pointerActive'),
      pixelSize: gl.getUniformLocation(program, 'u_pixelSize'),
      focusScale: gl.getUniformLocation(program, 'u_focusScale'),
      revealColor: gl.getUniformLocation(program, 'u_revealColor'),
      darkColor: gl.getUniformLocation(program, 'u_darkColor'),
      lightColor: gl.getUniformLocation(program, 'u_lightColor'),
      time: gl.getUniformLocation(program, 'u_time'),
    };

    const [dr, dg, db] = hexToRgbNormalized(darkColor);
    const [lr, lg, lb] = hexToRgbNormalized(lightColor);

    let imgWidth = 16;
    let imgHeight = 9;
    let imageReady = false;
    let disposed = false;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (disposed) return;
      imgWidth = img.naturalWidth || 16;
      imgHeight = img.naturalHeight || 9;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      imageReady = true;
    };
    img.src = src;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let cssWidth = canvas.clientWidth || window.innerWidth;
    let cssHeight = canvas.clientHeight || window.innerHeight;

    const updateSize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cssWidth = canvas.clientWidth || window.innerWidth;
      cssHeight = canvas.clientHeight || window.innerHeight;
      const w = Math.max(1, Math.floor(cssWidth * dpr));
      const h = Math.max(1, Math.floor(cssHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    updateSize();

    let targetX = cssWidth * 0.22;
    let targetY = cssHeight * 0.35;
    let currentX = targetX;
    let currentY = targetY;
    let hasMoved = false;
    let targetActive = 1.0;
    let currentActive = 1.0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      hasMoved = true;
      targetActive = 1.0;
    };

    const handlePointerLeave = () => {
      // Gently drift back into ambient mode when pointer leaves viewport
      hasMoved = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('resize', updateSize);

    let rafId = 0;

    const renderFrame = (now: number) => {
      if (disposed) return;
      updateSize();

      // Smooth figure-8 ambient sweep around the visible edges when idle
      if (!hasMoved && !prefersReducedMotion) {
        const t = now * 0.00038;
        targetX = cssWidth * (0.5 + 0.34 * Math.cos(t));
        targetY = cssHeight * (0.5 + 0.28 * Math.sin(t * 1.3));
        targetActive = 1.0;
      }

      const ease = prefersReducedMotion ? 1 : 0.14;
      currentX += (targetX - currentX) * ease;
      currentY += (targetY - currentY) * ease;
      currentActive += (targetActive - currentActive) * 0.1;

      if (imageReady) {
        gl.uniform1i(uniforms.image, 0);
        gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);
        gl.uniform2f(uniforms.imageSize, imgWidth, imgHeight);
        gl.uniform2f(uniforms.pointer, currentX * dpr, currentY * dpr);
        gl.uniform1f(uniforms.pointerRadius, pointerRadius * dpr);
        gl.uniform1f(uniforms.pointerActive, currentActive);
        gl.uniform1f(uniforms.pixelSize, pixelSize * dpr);
        gl.uniform1f(uniforms.focusScale, focusScale);
        gl.uniform1f(uniforms.revealColor, revealColor ? 1.0 : 0.0);
        gl.uniform3f(uniforms.darkColor, dr, dg, db);
        gl.uniform3f(uniforms.lightColor, lr, lg, lb);
        gl.uniform1f(uniforms.time, now * 0.001);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('resize', updateSize);
      gl.deleteTexture(texture);
      gl.deleteBuffer(posBuffer);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
    };
  }, [src, pixelSize, pointerRadius, focusScale, revealColor, darkColor, lightColor]);

  return (
    <canvas
      ref={canvasRef}
      aria-label={alt || undefined}
      aria-hidden={!alt}
      className={`block h-full w-full ${className}`}
    />
  );
}
