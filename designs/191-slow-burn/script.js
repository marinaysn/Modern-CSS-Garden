/*
  One number, the progress, moves a line across the paper. Noise bends the line,
  and the distance to it decides everything: clean paper, brown, black, ember, ash.
*/

const canvas = document.querySelector("canvas");
const sheet = document.querySelector(".sheet");
const input = document.querySelector("input");
const output = document.querySelector("output");
const button = document.querySelector("button");
const gl = canvas.getContext("webgl2", { alpha: false, antialias: false });

const SECONDS = 24; // from 0% to 100%
const ASPECT = 4;   // the same as .sheet in the CSS

/* ---------- Shaders ---------- */

const vertex = `#version 300 es
void main() {
  // One triangle that is bigger than the screen
  gl_Position = vec4(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1., 0, 1);
}`;

const fragment = `#version 300 es
precision highp float;
uniform vec3 place;     // the middle of the paper and its height, in pixels
uniform float time, progress;
uniform sampler2D words; // red: printed on the paper, green: behind it
out vec4 color;

const vec3 FIRE = vec3(1., .3, .06);

float hash(vec2 p) {
  uvec2 q = uvec2(ivec2(p)) * uvec2(1597334677u, 3812015801u);
  return float(((q.x ^ q.y) * 1597334677u) >> 8) / 16777216.;
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y);
}

float cloud(vec2 p) {
  float sum = 0., size = .5;
  for (int i = 0; i < 5; i++) {
    sum += noise(p) * size;
    p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.3;
    size *= .5;
  }
  return sum;
}

void main() {
  // The paper is 1 high and ${ASPECT} wide, with 0,0 in the middle
  vec2 p = (gl_FragCoord.xy - place.xy) / place.z;
  float pixel = 1. / place.z;
  vec2 half_ = vec2(${ASPECT / 2}., .5);

  float front = mix(-half_.x - .7, half_.x + .7, progress);
  float alive = smoothstep(.0, .09, progress) * (1. - smoothstep(.91, 1., progress));
  float flicker = .8 + .4 * noise(vec2(time * 3., 2.));

  // The dark table, lit by the fire
  float far = length(vec2(p.x - front, max(abs(p.y) - .4, 0.)));
  float glow = exp(-far * 2.) * alive * flicker;
  vec3 c = vec3(.05, .038, .033) * (.75 + .5 * cloud(p * vec2(2., 26.)));
  c += FIRE * glow * .16;

  vec2 uv = p / (half_ * 2.) + .5;
  bool near = all(lessThan(abs(p), half_ + .06));
  vec2 word = near ? texture(words, vec2(uv.x, 1. - uv.y)).rg : vec2(0);
  c = mix(c, vec3(.93, .68, .38) * (.75 + glow), word.g);

  if (near) {
    // d is the distance to the fire: more than 0 is paper, less than 0 is gone
    float rough = cloud(p * 2.6) - .5, fine = cloud(p * 15. + 3.) - .5;
    float d = p.x - front + rough * .85 + fine * .16 - pow(abs(p.y) * 2., 4.) * .1;

    // Slightly torn edges
    vec2 edge = half_ - abs(p) - (noise(p * 40.) * .5 + noise(p * 11.)) * .012;
    float inside = smoothstep(0., pixel * 1.5, min(edge.x, edge.y));

    // Paper: fibers, soft creases, printed words
    float fiber = noise(p * vec2(50., 210.)) + noise(p * vec2(190., 60.));
    float crease = cloud(p * 1.7 + 9.) - cloud(p * 1.7 + 9. + vec2(.03, -.03));
    vec3 paper = vec3(.86, .755, .585) * (.93 + fiber * .07 + crease * 1.3);
    paper *= .78 + .22 * smoothstep(0., .22, min(edge.x, edge.y) + .06);
    paper = mix(paper, vec3(.15, .1, .08), word.r * (.82 + fiber * .07));

    // Heat: brown first, then black
    paper *= mix(vec3(1), vec3(.44, .22, .09), smoothstep(.36, .09, d + fine * .12));
    paper = mix(paper, vec3(.022, .016, .014), smoothstep(.13, .05, d + fine * .05));
    paper += FIRE * exp(-max(d, 0.) * 6.) * .2 * flicker * alive;

    // Ash: thin black lace that stays for a moment behind the fire
    float lace = cloud(p * 13. + 20.);
    float left = smoothstep(.02, .05, lace - .36 + d * .75) * step(d, 0.);
    float vein = 1. - smoothstep(0., .035, abs(lace - .47));
    vec3 ash = vec3(.045, .04, .038) * (.6 + lace);
    ash += FIRE * vein * exp(d * 11.) * (.4 + noise(p * 9. - time * .9)) * alive;
    c = mix(c, ash, left * inside);

    c = mix(c, paper, smoothstep(-pixel, pixel, d) * inside);

    // The ember line: hot spots wander along it
    float heat = .3 + 1.1 * smoothstep(.25, .8, noise(p * 7. + vec2(0, time * .8)) * .6 + noise(p * 24. - time) * .5);
    float line = exp(-pow((d - .006) / .016, 2.)) * inside;
    c += mix(FIRE, vec3(1., .72, .32), clamp(heat - .45, 0., 1.)) * line * heat * 1.5;
    c += FIRE * exp(-abs(d) * 26.) * heat * .3 * inside;
  }

  // Sparks
  for (float i = 0.; i < 12.; i++) {
    float seed = hash(vec2(i, 3.)), t = time * (.16 + seed * .16) + seed * 9.;
    float age = fract(t), turn = hash(vec2(i, floor(t)));
    vec2 at = vec2(front + (turn - .5) * .5 + sin(age * 7. + i) * .07 * age, (fract(turn * 7.) - .5) * .8 + age * 1.3);
    float size = .0045 * (1. - age * .6) + pixel * .5;
    c += vec3(1., .5, .16) * exp(-dot(p - at, p - at) / (size * size)) * pow(1. - age, 1.5) * alive * step(.35, turn);
  }

  // A little smoke
  float up = p.y + .1;
  if (up > 0.) {
    float sway = (cloud(vec2(up * 1.1 - time * .22, 4.)) - .5) * up * 1.2;
    float side = (p.x - front - sway - .12) / (.14 + up * .3);
    float wisp = cloud(vec2(side * 2.2 + up, up * 1.7 - time * .4));
    c += vec3(.5, .46, .43) * exp(-side * side) * smoothstep(.38, .8, wisp) * smoothstep(0., .5, up) * exp(-up * .9) * alive * .3;
  }

  c = 1. - exp(-c * 1.5);
  color = vec4(c + (hash(gl_FragCoord.xy) - .5) / 255., 1);
}`;

/* ---------- Setup ---------- */

function makeProgram() {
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
  return program;
}

// Both texts in one picture: one in the red channel, one in the green
function drawWords() {
  const picture = new OffscreenCanvas(2048, 2048 / ASPECT);
  const pen = picture.getContext("2d");
  pen.fillRect(0, 0, picture.width, picture.height);
  pen.globalCompositeOperation = "lighter";
  pen.textAlign = "center";
  pen.textBaseline = "middle";
  pen.font = "italic 190px Georgia, serif";
  pen.fillStyle = "#f00";
  pen.fillText("Good things take time", 1024, 256, 1800);
  pen.fillStyle = "#0f0";
  pen.fillText("Worth the wait", 1024, 256, 1800);
  return picture;
}

/* ---------- Progress ---------- */

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
let progress = calm ? 45 : 0;
let running = !calm;
let time = 0, last = 0;
let draw = () => {};

function show() {
  input.value = progress;
  output.value = `${Math.floor(progress)}%`;
  input.setAttribute("aria-valuetext", output.value);
  button.textContent = progress >= 100 ? "Start again" : running ? "Pause" : "Burn";
}

function frame(now) {
  if (!running) return;
  const passed = Math.min(Math.max(now - last, 0) / 1000, .1);
  last = now;
  time += passed;
  progress = Math.min(progress + passed * 100 / SECONDS, 100);
  if (progress >= 100) running = false;
  show();
  draw();
  requestAnimationFrame(frame);
}

function run() {
  running = true;
  last = performance.now();
  requestAnimationFrame(frame);
}

button.addEventListener("click", () => {
  if (running) running = false;
  else {
    if (progress >= 100) progress = 0;
    run();
  }
  show();
});

input.addEventListener("input", () => {
  progress = Number(input.value);
  show();
  draw();
});

/* ---------- Start ---------- */

if (gl) {
  const program = makeProgram();
  const at = name => gl.getUniformLocation(program, name);
  const spot = { place: at("place"), time: at("time"), progress: at("progress") };
  gl.useProgram(program);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, drawWords());
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  draw = () => {
    const box = sheet.getBoundingClientRect(), view = canvas.getBoundingClientRect();
    const scale = canvas.width / view.width;
    gl.uniform3f(spot.place, (box.left + box.width / 2) * scale,
      canvas.height - (box.top + box.height / 2) * scale, box.height * scale);
    gl.uniform1f(spot.time, time);
    gl.uniform1f(spot.progress, progress / 100);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  new ResizeObserver(() => {
    const scale = Math.min(devicePixelRatio, 1.5);
    canvas.width = Math.max(1, canvas.clientWidth * scale);
    canvas.height = Math.max(1, canvas.clientHeight * scale);
    gl.viewport(0, 0, canvas.width, canvas.height);
    draw();
  }).observe(canvas);
  addEventListener("scroll", () => draw());
}

show();
if (running) run();
