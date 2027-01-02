/*
  One number, "deep", runs from 0 (surface) to 4 (Challenger Deep): one step for every section.
  The shader paints the water for it: daylight that loses red first, then green, then blue,
  rays from above, drifting marine snow, and the lamp on the rope.
*/

const canvas = document.querySelector("canvas");
const range = document.querySelector("input");
const output = document.querySelector("output");
const rope = document.querySelector(".rope");
const page = document.documentElement;
const gl = canvas.getContext("webgl2", { alpha: false, antialias: false });
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const meters = [0, 200, 1000, 4000, 10935];

let deep = 0, lamp = 0;
let draw = () => {};

/* ---------- Scrollbar ---------- */

function read() {
  const part = Math.min(Math.max(scrollY / Math.max(1, page.scrollHeight - innerHeight), 0), 1);
  deep = part * (meters.length - 1);
  const step = Math.min(Math.floor(deep), meters.length - 2);
  const depth = Math.round(meters[step] + (meters[step + 1] - meters[step]) * (deep - step));
  const text = `${depth.toLocaleString("en")} m`;

  if (document.activeElement !== range || !range.matches(":active")) range.value = part * 1000;
  range.setAttribute("aria-valuetext", text);
  output.textContent = text;
  rope.style.setProperty("--part", part);

  const box = rope.getBoundingClientRect(), size = box.width;
  lamp = box.top + size / 2 + part * (box.height - size);
  if (calm) draw();
}

range.addEventListener("input", () => {
  scrollTo({ top: range.value / 1000 * (page.scrollHeight - innerHeight), behavior: "instant" });
});
addEventListener("scroll", read, { passive: true });

/* ---------- Water ---------- */

const vertex = `#version 300 es
void main() {
  // One triangle that is bigger than the screen
  gl_Position = vec4(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1., 0, 1);
}`;

const fragment = `#version 300 es
precision highp float;
uniform vec2 size;  // in CSS pixels
uniform float scale, time, deep;
uniform vec2 lamp;  // in CSS pixels, from the top left
out vec4 color;

float hash(vec2 p) {
  uvec2 q = uvec2(ivec2(p)) * uvec2(1597334677u, 3812015801u);
  return float(((q.x ^ q.y) * 1597334677u) >> 8) / 16777216.;
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y);
}

void main() {
  vec2 pixel = vec2(gl_FragCoord.x / scale, size.y - gl_FragCoord.y / scale);
  float unit = size.y;
  vec2 p = pixel / unit;            // 1 is the height of the window
  float here = deep + p.y * .8;     // the lower edge of the picture is already deeper

  // Daylight: water takes red first, then green, then blue
  vec3 day = vec3(.5, .95, 1.) * exp(-here * vec3(3.4, 1.75, 1.25));
  vec3 c = day * vec3(.62, .78, .86);

  // Rays from a sun above the left side, moved by the waves
  vec2 sun = vec2(size.x / unit * .32, -.55 - deep * .8);
  vec2 away = p - sun;
  float angle = atan(away.x, away.y);
  float rays = noise(vec2(angle * 13. + time * .07, time * .16)) * noise(vec2(angle * 31. - time * .11, time * .2 + 9.));
  rays = smoothstep(.12, .75, rays) * exp(-here * 2.3) * exp(-abs(angle) * 1.1);
  c += vec3(.55, .95, .95) * rays * .95;

  // The surface from below: bright and restless, and soon out of sight
  float roof = deep * 1.25 + p.y;
  if (roof < .3) {
    float wave = noise(vec2(p.x * 5. + time * .3, time * .35)) * .6 + noise(vec2(p.x * 13. - time * .4, time * .6)) * .3;
    float band = noise(vec2(p.x * 7. + wave * 2., (roof + .03) * 70. / (roof * 8. + .6) - time * .5));
    c += vec3(.75, 1., .97) * smoothstep(.13 + wave * .05, 0., roof) * (.35 + .9 * band * band);
  }

  // The lamp lights the water to its left
  vec2 toLamp = (pixel - lamp) / unit;
  float far = length(toLamp);
  float beam = exp(-abs(toLamp.y) / (.025 + .13 * max(-toLamp.x, 0.))) * smoothstep(.02, -.12, toLamp.x);
  float night = smoothstep(.5, 2.2, deep);
  float shine = (beam * .3 + .1 / (1. + far * far * 130.)) * exp(-far * 1.9);
  vec3 warm = mix(vec3(1., .86, .6), vec3(.45, .8, .95), smoothstep(0., .9, far));
  c += warm * shine * mix(.25, .8, night);

  // Marine snow: five layers, near ones are big, soft and quick
  for (float i = 0.; i < 5.; i++) {
    float near = 1. - i / 5., cell = mix(.045, .22, near * near);
    vec2 q = p + vec2(sin(time * .13 + i * 2.) * .03, deep * mix(.25, 1.3, near) - time * mix(.004, .014, near) + i * 7.3);
    vec2 id = floor(q / cell), at = fract(q / cell);
    float chance = hash(id + i * 91.);
    if (chance > .42) continue;
    vec2 middle = .3 + .4 * vec2(hash(id + 17.), hash(id + 43.));
    middle += .1 * vec2(sin(time * .4 + chance * 90.), cos(time * .33 + chance * 70.));
    float large = mix(.03, .1, hash(id + 71.)) * mix(1., 1.35, near);
    float flake = smoothstep(large, large * mix(.55, .1, near), length(at - middle)) * mix(.8, .28, near * near);
    vec3 lit = day * .5 + warm * shine * 2.6;
    c += flake * (lit + beam * warm * .5 * night * exp(-far));

    // Some of them are alive, and answer with light of their own
    if (chance < .05) {
      float pulse = pow(.5 + .5 * sin(time * (.5 + chance * 9.) + chance * 400.), 6.);
      float halo = exp(-dot(at - middle, at - middle) * 60.);
      c += mix(vec3(.1, .6, 1.), vec3(.15, 1., .7), hash(id + 5.)) * (flake * 2.5 + halo * .35) * pulse * smoothstep(1.2, 2.3, deep);
    }
  }

  c += vec3(.001, .004, .009);
  c = pow(1. - exp(-c * 1.35), vec3(.4545));
  color = vec4(c + (hash(gl_FragCoord.xy) - .5) / 100., 1);
}`;

if (gl) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) || "The shader did not compile");
  }
  gl.useProgram(program);
  const spot = Object.fromEntries(["size", "scale", "time", "deep", "lamp"].map(name => [name, gl.getUniformLocation(program, name)]));
  let time = 20, last = 0;

  draw = () => {
    const box = rope.getBoundingClientRect();
    gl.uniform2f(spot.size, canvas.clientWidth, canvas.clientHeight);
    gl.uniform1f(spot.scale, canvas.width / canvas.clientWidth);
    gl.uniform1f(spot.time, time);
    gl.uniform1f(spot.deep, deep);
    gl.uniform2f(spot.lamp, box.left + box.width / 2, lamp);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const frame = now => {
    time += Math.min(Math.max(now - last, 0) / 1000, .1);
    last = now;
    draw();
    requestAnimationFrame(frame);
  };

  new ResizeObserver(() => {
    if (!canvas.clientWidth || !canvas.clientHeight) return;
    const scale = Math.min(devicePixelRatio, 1.5);
    canvas.width = Math.round(canvas.clientWidth * scale);
    canvas.height = Math.round(canvas.clientHeight * scale);
    gl.viewport(0, 0, canvas.width, canvas.height);
    read();
    draw();
  }).observe(canvas);

  if (!calm) requestAnimationFrame(frame);
}

addEventListener("resize", read);
read();
