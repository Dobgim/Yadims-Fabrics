"use client";

import * as React from "react";

/**
 * Live animated silk: satin folds drifting under a slow light, drawn by a
 * small WebGL shader. It reads like looping footage of cloth, but it is drawn
 * artwork, in keeping with the rule that every photograph on the site is of
 * stock the shop actually has (see `src/data/images.ts`).
 *
 * Cheap by design: rendered below screen resolution (the folds are smooth, so
 * upscaling costs nothing visible), paused while the hero is off-screen, and
 * drawn as a single still frame for visitors who ask for reduced motion. If
 * WebGL is unavailable the canvas stays transparent and the vector drape
 * beneath it shows instead.
 */

const VERTEX = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`;

// Colours are the brand burgundy scale (#3A0F1D, #722239, #A63A55) and gold #DEC260.
const FRAGMENT = `
precision mediump float;
uniform vec2 r;
uniform float t;

// Long folds running on a diagonal, bent by a slow warp: drapery, not ripples.
float fold(vec2 p) {
  p = mat2(0.82, -0.57, 0.57, 0.82) * p;
  float warp = sin(p.y * 0.55 + t * 0.18) * 1.6 + sin(p.y * 1.4 - t * 0.12 + p.x * 0.3) * 0.5;
  float v = sin(p.x * 1.7 + warp + t * 0.3) * 0.6;
  v += sin(p.x * 3.9 + warp * 1.6 - t * 0.22) * 0.18;
  v += sin(p.x * 0.6 - t * 0.1 + p.y * 0.2) * 0.4;
  return v;
}

void main() {
  vec2 p = gl_FragCoord.xy / r.y * 3.4;
  float e = 0.01;
  float c = fold(p);
  float dx = (fold(p + vec2(e, 0.0)) - c) / e;
  float dy = (fold(p + vec2(0.0, e)) - c) / e;
  vec3 n = normalize(vec3(-dx * 1.1, -dy * 1.1, 1.0));

  vec3 light = normalize(vec3(-0.4, 0.6, 0.7));
  vec3 halfway = normalize(light + vec3(0.0, 0.0, 1.0));
  float diffuse = clamp(dot(n, light), 0.0, 1.0);
  float facing = clamp(dot(n, halfway), 0.0, 1.0);

  vec3 deep = vec3(0.227, 0.059, 0.114);
  vec3 wine = vec3(0.447, 0.133, 0.224);
  vec3 rose = vec3(0.651, 0.227, 0.333);
  vec3 gold = vec3(0.871, 0.761, 0.376);

  vec3 col = mix(deep, wine, diffuse * diffuse);
  col += rose * pow(facing, 3.0) * 0.5;   // broad satin sheen
  col += gold * pow(facing, 30.0) * 0.4;  // tight gold glint on the crests

  vec2 q = gl_FragCoord.xy / r;
  col *= 0.65 + 0.35 * pow(16.0 * q.x * q.y * (1.0 - q.x) * (1.0 - q.y), 0.25);

  gl_FragColor = vec4(col, 1.0);
}
`;

/** Fraction of CSS pixels actually rendered. */
const RENDER_SCALE = 0.6;
/** Time used for the single frame shown under reduced motion. */
const STILL_TIME = 8;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
}

export function SilkBackdrop({ className }: { className?: string }) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
    if (!gl) return;

    const vs = compile(gl, gl.VERTEX_SHADER, VERTEX);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
    const program = gl.createProgram();
    if (!vs || !fs || !program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    // One triangle that covers the whole viewport
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "a");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "r");
    const uTime = gl.getUniformLocation(program, "t");

    const resize = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 1) * RENDER_SCALE;
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };

    const draw = (seconds: number) => {
      gl.uniform1f(uTime, seconds);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let visible = true;
    const start = performance.now();

    const loop = (now: number) => {
      draw(STILL_TIME + (now - start) / 1000);
      frame = visible ? requestAnimationFrame(loop) : 0;
    };

    resize();
    draw(STILL_TIME);
    setReady(true);

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !still && !frame) frame = requestAnimationFrame(loop);
    });
    observer.observe(canvas);

    const onResize = () => {
      resize();
      if (still) draw(STILL_TIME);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`transition-opacity duration-[1600ms] ease-luxe ${ready ? "opacity-100" : "opacity-0"} ${className ?? ""}`}
    />
  );
}
