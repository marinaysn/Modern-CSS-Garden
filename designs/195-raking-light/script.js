/*
  A stonecutter's letters are V-shaped: the further from the edge, the deeper.
  1. The word is drawn on a 2D canvas, and every pixel gets its distance to the edge.
  2. The shader uses that distance as depth. From every point it walks towards the lamp,
     and if the stone is in the way, the point is in shadow.
*/

const canvas = document.querySelector("canvas");
const word = document.querySelector("#word");
const slider = document.querySelector("#light");
const gl = canvas.getContext("webgl2", { alpha: false, antialias: false });
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Shaders ---------- */

const vertex = `#version 300 es
void main() {
  // One triangle that is bigger than the screen
  gl_Position = vec4(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1., 0, 1);
}`;

const fragment = `#version 300 es
precision highp float;
uniform vec2 size;        // in CSS pixels
uniform float scale;      // canvas pixels in one CSS pixel
uniform vec2 lamp;        // in CSS pixels, from the top left
uniform sampler2D depths; // distance to the edge of the letters, in CSS pixels
out vec4 color;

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
  float sum = 0., part = .5;
  for (int i = 0; i < 5; i++) {
    sum += noise(p) * part;
    p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.3;
    part *= .5;
  }
  return sum;
}

float cut(vec2 p) { return -texture(depths, p / size).r; }

// The average of five places, so the walls of the letters are smooth
float smoothCut(vec2 p) {
  return (cut(p) + cut(p + vec2(1.3, .5)) + cut(p + vec2(-.5, 1.3)) + cut(p - vec2(1.3, .5)) + cut(p - vec2(-.5, 1.3))) / 5.;
}

// Small holes, stretched along the layers of the stone
float pores(vec2 p) {
  return smoothstep(.63, .74, cloud(p * vec2(.05, .12) + 40.)) * smoothstep(.5, .75, noise(p * .012));
}

float stone(vec2 p) {
  float deep = smoothCut(p);
  // The chisel leaves smoother walls than the old surface
  float rough = mix(1., .3, smoothstep(0., -3., deep));
  return deep + (cloud(p * .008) * 9. + cloud(p * .22) * .75 - pores(p) * 1.6) * rough;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x / scale, size.y - gl_FragCoord.y / scale);
  float deep = cut(p);

  vec2 e = vec2(.8, 0);
  vec3 normal = normalize(vec3(stone(p - e.xy) - stone(p + e.xy), stone(p - e.yx) - stone(p + e.yx), 2. * e.x));

  float reach = length(size);
  vec3 way = vec3(lamp - p, reach * .11 - deep);
  float far = length(way);
  vec3 to = way / far;

  // Walk towards the lamp. Further blockers make softer shadows.
  float sun = 1., flat_ = max(length(to.xy), .001);
  float end = min(length(way.xy), 90.);
  float jitter = hash(gl_FragCoord.xy);
  for (float i = 0.; i < 40.; i++) {
    float t = (i + jitter) / 40.;
    t = t * t * end + .6;
    float above = deep + to.z / flat_ * t - cut(p + to.xy / flat_ * t);
    sun = min(sun, .5 + above / (t * .09 + .5));
  }
  sun = smoothstep(0., 1., sun);

  float fade = 1. / (1. + pow(far / (reach * .42), 2.));
  float lit = max(dot(normal, to), 0.) * sun * fade;

  // Limestone: warm, with soft layers
  float layer = cloud(vec2(p.x * .003, p.y * .02 + cloud(p * .006) * 2.));
  vec3 rock = mix(vec3(.7, .63, .54), vec3(.92, .88, .8), layer * 1.25);
  rock *= .9 + .2 * noise(p * .9);
  rock *= 1. - pores(p) * .35 * smoothstep(-2., 0., deep);

  vec3 c = rock * vec3(1., .86, .68) * lit * 4.2;
  // A little light comes back from the stone itself, less of it deep in the letters
  c += rock * vec3(.38, .37, .4) * (.05 + .22 * fade) * (.35 + .65 * exp(deep * .07)) * (.6 + .4 * normal.z);

  c = 1. - exp(-c * 1.15);
  c = pow(c, vec3(1.08));
  color = vec4(c + (jitter - .5) / 200., 1);
}`;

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

/* ---------- Letters ---------- */

const pen = document.createElement("canvas").getContext("2d", { willReadFrequently: true });

// Squared distance to the nearest 0 in one line (Felzenszwalb and Huttenlocher)
function measure(grid, start, step, count, line, spots, walls) {
  for (let i = 0; i < count; i++) line[i] = grid[start + i * step];
  let k = 0;
  spots[0] = 0;
  walls[0] = -Infinity;
  walls[1] = Infinity;
  for (let i = 1; i < count; i++) {
    let cross;
    do {
      const j = spots[k];
      cross = (line[i] - line[j] + i * i - j * j) / (i - j) / 2;
    } while (cross <= walls[k] && --k > -1);
    k++;
    spots[k] = i;
    walls[k] = cross;
    walls[k + 1] = Infinity;
  }
  k = 0;
  for (let i = 0; i < count; i++) {
    while (walls[k + 1] < i) k++;
    const j = spots[k];
    grid[start + i * step] = line[j] + (i - j) ** 2;
  }
}

function carve() {
  const { clientWidth, clientHeight } = canvas;
  const scale = Math.min(1.5, 1400 / clientWidth);
  const wide = Math.ceil(clientWidth * scale), high = Math.ceil(clientHeight * scale);
  pen.canvas.width = wide;
  pen.canvas.height = high;

  const text = word.value.trim().toUpperCase();
  const font = size => `600 ${size}px "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif`;
  pen.letterSpacing = "0px";
  pen.font = font(100);
  // As wide as the wall allows, but never too tall for it
  const size = Math.min(wide * .84 / (pen.measureText(text).width / 100 + text.length * .05), high * .5);
  pen.font = font(size);
  pen.letterSpacing = `${size * .05}px`;
  pen.textAlign = "center";
  const box = pen.measureText("H");
  pen.fillText(text, wide / 2 + size * .025, high * .45 + box.actualBoundingBoxAscent / 2);

  const alpha = pen.getImageData(0, 0, wide, high).data;
  const grid = new Float64Array(wide * high);
  for (let i = 0; i < grid.length; i++) {
    const a = alpha[i * 4 + 3] / 255;
    grid[i] = a === 1 ? 1e10 : Math.max(0, a - .5) ** 2;
  }
  const longest = Math.max(wide, high);
  const line = new Float64Array(longest), spots = new Uint16Array(longest), walls = new Float64Array(longest + 1);
  for (let x = 0; x < wide; x++) measure(grid, x, wide, high, line, spots, walls);
  for (let y = 0; y < high; y++) measure(grid, y * wide, 1, wide, line, spots, walls);

  const depths = Float32Array.from(grid, value => Math.min(Math.sqrt(value), 1e3) / scale);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, wide, high, 0, gl.RED, gl.FLOAT, depths);
}

/* ---------- Light ---------- */

// Both in parts of the wall: 0 is left or top, 1 is right or bottom
const lamp = { x: .8, y: .05 };
const goal = { x: 0, y: 0 };
let moving = false, last = 0;
let draw = () => {};

// The slider moves the lamp in an arc over the word, like the sun
function fromSlider() {
  const part = slider.value / 100;
  goal.x = -.05 + part * 1.1;
  goal.y = .3 - Math.sin(part * Math.PI) * .25;
}

function frame(now) {
  const passed = Math.min(Math.max(now - last, 0) / 1000, .1);
  last = now;
  const step = 1 - Math.exp(-passed * 3.5);
  lamp.x += (goal.x - lamp.x) * step;
  lamp.y += (goal.y - lamp.y) * step;
  moving = Math.hypot(goal.x - lamp.x, goal.y - lamp.y) > .0005;
  draw();
  if (moving) requestAnimationFrame(frame);
}

function move() {
  if (calm) {
    Object.assign(lamp, goal);
    draw();
  } else if (!moving) {
    moving = true;
    last = performance.now();
    requestAnimationFrame(frame);
  }
}

slider.addEventListener("input", () => { fromSlider(); move(); });

for (const type of ["pointermove", "pointerdown"]) {
  canvas.addEventListener(type, event => {
    goal.x = event.offsetX / canvas.clientWidth;
    goal.y = event.offsetY / canvas.clientHeight;
    move();
  });
}

/* ---------- Start ---------- */

document.querySelector("form").addEventListener("submit", event => event.preventDefault());

if (gl) {
  const program = makeProgram();
  const at = name => gl.getUniformLocation(program, name);
  const spot = { size: at("size"), scale: at("scale"), lamp: at("lamp") };
  gl.useProgram(program);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const name of ["MIN_FILTER", "MAG_FILTER"]) gl.texParameteri(gl.TEXTURE_2D, gl[`TEXTURE_${name}`], gl.LINEAR);
  for (const name of ["WRAP_S", "WRAP_T"]) gl.texParameteri(gl.TEXTURE_2D, gl[`TEXTURE_${name}`], gl.CLAMP_TO_EDGE);

  draw = () => {
    const { clientWidth, clientHeight } = canvas;
    gl.uniform2f(spot.size, clientWidth, clientHeight);
    gl.uniform1f(spot.scale, canvas.width / clientWidth);
    gl.uniform2f(spot.lamp, lamp.x * clientWidth, lamp.y * clientHeight);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  new ResizeObserver(() => {
    if (!canvas.clientWidth || !canvas.clientHeight) return;
    const scale = Math.min(devicePixelRatio, 1.5);
    canvas.width = Math.round(canvas.clientWidth * scale);
    canvas.height = Math.round(canvas.clientHeight * scale);
    gl.viewport(0, 0, canvas.width, canvas.height);
    carve();
    draw();
  }).observe(canvas);

  word.addEventListener("input", () => { carve(); draw(); });
}

fromSlider();
move();
