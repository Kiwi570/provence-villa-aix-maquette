/* Eau de la piscine en WebGL : surface en mouvement, carrelage vu à travers l'eau (réfraction), reflets et caustiques,
   ronds au doigt ou à la souris, gouttes de temps en temps pour que l'eau vive seule.
   Rendu limité à la zone visible du bassin (scissor), densité de pixels plafonnée, qualité qui baisse si les images tardent.
   Retourne null sans WebGL : le fond CSS du bassin reste. */
const VS = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;
const FS = `precision mediump float;
uniform vec2 uRes; uniform float uT; uniform float uDpr; uniform vec4 uR[8];
float h(vec2 q){
  float v = sin(q.x*0.021 + uT*0.9)*0.45 + sin(q.y*0.026 - uT*0.75)*0.45 + sin((q.x*0.6+q.y)*0.014 + uT*1.25)*0.35;
  for (int i = 0; i < 8; i++) {
    vec4 r = uR[i]; float age = uT - r.z;
    if (age > 0.0 && age < 3.5) {
      float d = distance(q, r.xy); float w = d - age*210.0;
      v += r.w * sin(w*0.07) * exp(-w*w*0.00035) * exp(-age*1.1) * 2.4;
    }
  }
  return v;
}
void main(){
  vec2 q = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;
  float e = 2.0;
  float hx = h(q + vec2(e, 0.0)) - h(q - vec2(e, 0.0));
  float hy = h(q + vec2(0.0, e)) - h(q - vec2(0.0, e));
  vec2 off = vec2(hx, hy) * 7.0;
  vec2 t = (q + off) / 34.0;
  vec2 f = abs(fract(t) - 0.5);
  float joint = smoothstep(0.455, 0.49, max(f.x, f.y));
  float y = q.y / (uRes.y / uDpr);
  vec3 c = mix(vec3(0.42, 0.82, 0.85), vec3(0.15, 0.58, 0.66), clamp(y*0.8 + 0.1, 0.0, 1.0));
  c = mix(c, c * 1.18 + 0.05, joint * 0.55);
  vec2 k = (q + off * 9.0) * 0.022;
  float ca = abs(sin(k.x + sin(k.y*1.3 + uT*0.8)*1.6) * sin(k.y + sin(k.x*1.1 - uT*0.6)*1.6));
  c += pow(1.0 - ca, 9.0) * 0.32;
  vec3 n = normalize(vec3(-hx, -hy, 0.9));
  float s = pow(max(dot(n, normalize(vec3(0.35, -0.55, 0.75))), 0.0), 60.0);
  c += s * 0.55;
  gl_FragColor = vec4(c, 1.0);
}`;

export function eauPiscine(canvas, { zone } = {}) {
  let gl;
  try { gl = canvas.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: false, powerPreference: 'low-power' }); } catch (e) { gl = null; }
  if (!gl) return null;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; };
  const vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
  if (!vs || !fs) return null;
  const pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
  gl.useProgram(pr);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = { res: gl.getUniformLocation(pr, 'uRes'), t: gl.getUniformLocation(pr, 'uT'), dpr: gl.getUniformLocation(pr, 'uDpr'), r: gl.getUniformLocation(pr, 'uR') };
  const ronds = new Float32Array(32); let iRond = 0;
  const tel = matchMedia('(max-width: 760px)').matches;
  let qualite = tel ? 0.75 : 0.8, lentes = 0, temps = 0, prochaine = 1.2, W = 0, H = 0;
  const dims = () => {
    const d = Math.min(window.devicePixelRatio || 1, qualite);
    const w = Math.max(1, Math.round(canvas.clientWidth * d)), hh = Math.max(1, Math.round(canvas.clientHeight * d));
    if (w !== W || hh !== H) { W = w; H = hh; canvas.width = w; canvas.height = hh; }
    return d;
  };
  let dpr = dims();
  new ResizeObserver(() => { dpr = dims(); }).observe(canvas);
  function rond(x, y, force = 1) {
    ronds.set([x, y, temps, force], (iRond % 8) * 4); iRond++;
  }
  function image(dt) {
    temps += Math.min(dt, 0.05);
    /* Qualité qui s'adapte : plusieurs images lentes de suite, on baisse la densité. */
    if (dt > 0.034) { if (++lentes > 20 && qualite > 0.45) { qualite -= 0.12; lentes = 0; dpr = dims(); } } else lentes = Math.max(0, lentes - 1);
    const z = zone ? zone() : null;
    prochaine -= dt;
    if (prochaine <= 0 && z) { rond(z.l + z.w * (0.15 + Math.random() * 0.7), z.t + z.h * (0.15 + Math.random() * 0.7), 0.6); prochaine = 1.6 + Math.random() * 2.2; }
    gl.viewport(0, 0, W, H);
    if (z) {
      gl.enable(gl.SCISSOR_TEST);
      const sx = Math.max(0, Math.floor(z.l * dpr) - 2), sw = Math.min(W, Math.ceil(z.w * dpr) + 4);
      const sy = Math.max(0, Math.floor(H - (z.t + z.h) * dpr) - 2), shh = Math.min(H, Math.ceil(z.h * dpr) + 4);
      gl.scissor(sx, sy, sw, shh);
    }
    gl.uniform2f(U.res, W, H); gl.uniform1f(U.t, temps); gl.uniform1f(U.dpr, dpr); gl.uniform4fv(U.r, ronds);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }
  image(0.016);
  return { image, rond };
}
