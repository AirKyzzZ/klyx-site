"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

type Rgb = [number, number, number];

const PALETTES = {
  orange: {
    base: [245, 78, 0],
    field: [205, 58, 0],
    dot: [251, 250, 248],
    fieldAmount: 1,
  },
  ink: {
    base: [26, 25, 23],
    field: [245, 78, 0],
    dot: [251, 250, 248],
    fieldAmount: 0.9,
  },
} satisfies Record<
  string,
  { base: Rgb; field: Rgb; dot: Rgb; fieldAmount: number }
>;

const VERTEX = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAGMENT = `
precision highp float;
uniform vec2 uRes;
uniform float uDpr;
uniform float uTime;
uniform float uReveal;
uniform vec2 uMouse;
uniform float uMouseAmt;
uniform sampler2D uTex;
uniform vec2 uTexSize;
uniform vec2 uFocus;
uniform float uZoom;
uniform float uHasTex;
uniform float uCell;
uniform float uFieldAmt;
uniform vec3 uBase;
uniform vec3 uField;
uniform vec3 uDot;

vec2 imageUv(vec2 p) {
  float s = max(uRes.x / uTexSize.x, uRes.y / uTexSize.y) * uZoom;
  vec2 size = uTexSize * s;
  return (p - (uRes - size) * uFocus) / size;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float cell = uCell * uDpr;
  float ca = 0.70710678;
  vec2 q = vec2(ca * p.x - ca * p.y, ca * p.x + ca * p.y);
  vec2 cq = (floor(q / cell) + 0.5) * cell;
  vec2 c = vec2(ca * cq.x + ca * cq.y, -ca * cq.x + ca * cq.y);
  float d = length(q - cq);
  float aa = 0.8 * uDpr;

  float mouse = uMouseAmt * exp(-pow(length(c - uMouse) / (150.0 * uDpr), 2.0));
  float sweep = 0.5 + 0.5 * sin(uTime * 0.7 - (c.x + c.y) / uRes.x * 5.0);

  float tone = 0.0;
  if (uHasTex > 0.5) {
    vec2 uv = imageUv(c);
    if (uv.x > 0.0 && uv.x < 1.0 && uv.y > 0.0 && uv.y < 1.0) {
      tone = pow(texture2D(uTex, uv).r, 1.1);
      tone *= pow(clamp((1.0 - uv.y) / 0.2, 0.0, 1.0), 1.4);
    }
    float wipe = clamp(uReveal * 1.6 - (1.0 - c.x / uRes.x) * 0.6, 0.0, 1.0);
    tone *= smoothstep(0.0, 1.0, wipe);
    tone *= 0.86 + 0.14 * sweep;
    tone = clamp(tone + mouse * 0.22 * smoothstep(0.02, 0.2, tone), 0.0, 1.0);
  }

  vec2 n = c / uDpr;
  float drift = sin(n.x * 0.0065 + uTime * 0.45) * sin(n.y * 0.009 - uTime * 0.32);
  float glow = exp(-length(c - vec2(uRes.x * 0.9, -uRes.y * 0.1)) / (uRes.x * 0.75));
  float field = uFieldAmt * (0.06 + 0.2 * glow + 0.09 * drift + 0.06 * sweep) + mouse * 0.7;
  field *= 1.0 - smoothstep(0.02, 0.18, tone);
  field = clamp(field, 0.0, 1.0);

  float lens = 1.0 + 0.18 * mouse;
  float rField = cell * 0.48 * lens * sqrt(field);
  float rDot = tone > 0.03 ? cell * 0.64 * lens * sqrt(tone) : 0.0;

  vec3 col = uBase;
  col = mix(col, uField, 1.0 - smoothstep(rField - aa, rField + aa, d));
  col = mix(col, uDot, 1.0 - smoothstep(rDot - aa, rDot + aa, d));
  gl_FragColor = vec4(col, 1.0);
}
`;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("halftone: cannot create shader");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(`halftone: ${gl.getShaderInfoLog(shader) ?? "compile"}`);
  }
  return shader;
}

function rgb(color: Rgb) {
  return color.map((v) => v / 255) as Rgb;
}

export function HalftoneCanvas({
  tone,
  focus = [0.5, 0.5],
  mobileFocus,
  zoom = 1,
  cell = 4.5,
  palette = "orange",
  reveal = false,
  className,
}: {
  tone?: string;
  focus?: [number, number];
  mobileFocus?: [number, number];
  zoom?: number;
  cell?: number;
  palette?: keyof typeof PALETTES;
  reveal?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const focusKey = focus.join();
  const mobileKey = mobileFocus?.join();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const gl = canvas.getContext("webgl", {
      antialias: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );
    const aPos = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const u = (name: string) => gl.getUniformLocation(program, name);
    const colors = PALETTES[palette];
    gl.uniform3fv(u("uBase"), rgb(colors.base));
    gl.uniform3fv(u("uField"), rgb(colors.field));
    gl.uniform3fv(u("uDot"), rgb(colors.dot));
    gl.uniform1f(u("uFieldAmt"), colors.fieldAmount);
    gl.uniform1f(u("uZoom"), zoom);
    gl.uniform1f(u("uCell"), cell);
    gl.uniform1f(u("uHasTex"), 0);
    gl.uniform2f(u("uTexSize"), 1, 1);

    let hasTexture = !tone;
    let revealStart = 0;
    let visible = false;
    let frame = 0;
    let mouseAmt = 0;
    let mouseTarget = 0;
    const mouse = { x: -1e4, y: -1e4 };
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const start = performance.now();

    if (tone) {
      const image = new Image();
      image.decoding = "async";
      image.onload = () => {
        const texture = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.LUMINANCE,
          gl.LUMINANCE,
          gl.UNSIGNED_BYTE,
          image,
        );
        for (const param of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) {
          gl.texParameteri(gl.TEXTURE_2D, param, gl.CLAMP_TO_EDGE);
        }
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.uniform1i(u("uTex"), 0);
        gl.uniform2f(u("uTexSize"), image.naturalWidth, image.naturalHeight);
        gl.uniform1f(u("uHasTex"), 1);
        hasTexture = true;
        schedule();
      };
      image.src = tone;
    }

    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      const [fx, fy] = (mobileKey && width < 1024 ? mobileKey : focusKey)
        .split(",")
        .map(Number);
      gl.uniform2f(u("uFocus"), fx, fy);
      schedule();
    };

    const draw = (now: number) => {
      frame = 0;
      if (!hasTexture || !visible) return;
      if (!revealStart) revealStart = now;
      mouseAmt += (mouseTarget - mouseAmt) * 0.08;
      gl.uniform2f(u("uRes"), canvas.width, canvas.height);
      gl.uniform1f(u("uDpr"), dpr);
      gl.uniform1f(u("uTime"), (now - start) / 1000);
      gl.uniform1f(
        u("uReveal"),
        reveal ? Math.min(1, (now - revealStart) / 1600) : 1,
      );
      gl.uniform2f(u("uMouse"), mouse.x * dpr, mouse.y * dpr);
      gl.uniform1f(u("uMouseAmt"), mouseAmt);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      canvas.dataset.ready = "true";
      schedule();
    };

    function schedule() {
      if (!frame && visible && !document.hidden) {
        frame = requestAnimationFrame(draw);
      }
    }

    const onPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
      mouseTarget =
        mouse.x >= 0 &&
        mouse.y >= 0 &&
        mouse.x <= rect.width &&
        mouse.y <= rect.height
          ? 1
          : 0;
    };

    const sizeObserver = new ResizeObserver(resize);
    sizeObserver.observe(canvas);
    const viewObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        schedule();
      },
      { rootMargin: "200px" },
    );
    viewObserver.observe(canvas);
    addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", schedule);

    return () => {
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      viewObserver.disconnect();
      removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", schedule);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [tone, focusKey, mobileKey, zoom, cell, palette, reveal]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 size-full opacity-0 transition-opacity duration-500 data-ready:opacity-100",
        className,
      )}
    />
  );
}
