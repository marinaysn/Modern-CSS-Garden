/*
  Ferrofluid is oil with tiny pieces of iron. A magnet pulls it into spikes.
  Here the magnet is the password: the stronger it is, the longer the spikes.
  1. judge() gives the password a number from 0 to 1.
  2. A spring follows that number, so the liquid swings a little.
  3. The liquid is a net of points that the graphics card lifts into spikes. It is black,
     so all you see is the mirror picture of the lamps.
*/

const canvas = document.querySelector("canvas");
const form = document.querySelector("form");
const input = document.querySelector("input");
const button = document.querySelector("button");
const note = document.querySelector("#status");
const gl = canvas.getContext("webgl2", { alpha: false, antialias: true });
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Password ---------- */

// Hackers try these first. A real website checks a much longer list on the server.
const common = ["password", "qwerty", "letmein", "welcome", "iloveyou", "admin", "dragon", "monkey", "12345", "abc"];
const kinds = [[/\p{Ll}/u, 26, "small letters"], [/\p{Lu}/u, 26, "capital letters"], [/\d/, 10, "a number"], [/[^\p{L}\d]/u, 32, "a symbol"]];

function judge(password) {
  const plain = password.toLowerCase().replaceAll("@", "a").replaceAll("$", "s").replaceAll("0", "o").replaceAll("3", "e");
  const easy = common.find(word => password.toLowerCase().includes(word) || plain.includes(word));
  const signs = kinds.reduce((sum, [test, count]) => sum + (test.test(password) ? count : 0), 0);
  // "aaaa" and "1234" are long, but every sign that follows the last one by rule is worth little
  let length = 0;
  for (let i = 0; i < password.length; i++) {
    const jump = Math.abs(password.charCodeAt(i) - password.charCodeAt(i - 1));
    length += jump <= 1 ? .3 : 1;
  }
  if (easy) length = Math.max(0, length - easy.length * .9);
  const level = signs ? Math.min(1, length * Math.log2(signs) / 85) : 0;
  return { level, easy, missing: kinds.find(([test]) => !test.test(password))?.[2] };
}

const words = [[.25, "Barely a ripple."], [.5, "The first spikes."], [.8, "Sharp."], [1, "Very sharp."]];

function describe({ level, easy, missing }, password) {
  if (!password) return "Just liquid. Type to switch on the magnet.";
  if (easy) return "Easy to guess: hackers try this word first.";
  if (level === 1) return "As sharp as it gets. Nobody will touch this one.";
  const word = words.find(([until]) => level < until)[1];
  return `${word} Next: ${missing && password.length > 7 ? `add ${missing}` : "make it longer"}.`;
}

/* ---------- Liquid ---------- */

// The same for both programs: the camera and the shape of the liquid
const shared = `#version 300 es
precision highp float;
uniform vec2 size;
uniform float time, pull, mirror; // pull: how strong the magnet is
uniform vec3 glow;

const float wide = 1.25; // the radius of the puddle
const float cell = .25;  // the distance between two spikes
const vec3 eye = vec3(0, 2.1, 3.6);

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

mat3 camera() {
  vec3 ahead = normalize(vec3(0, .2, 0) - eye), side = normalize(cross(ahead, vec3(0, 1, 0)));
  return mat3(side, cross(side, ahead), ahead);
}

// How far the picture reaches, in parts of its shorter side
vec2 reach() { return size / min(size.x, size.y * .95); }

// The distance to the middle of the nearest hexagon, and which one it is
vec3 hexagon(vec2 p) {
  const vec2 s = vec2(1, 1.7320508);
  vec2 a = mod(p, s) - s * .5, b = mod(p - s * .5, s) - s * .5;
  vec2 near = dot(a, a) < dot(b, b) ? a : b;
  return vec3(length(near), p - near);
}

// One point of the flat puddle, lifted to its place
vec3 lift(vec2 q) {
  float r = length(q) / wide, hill = max(0., 1. - r * r);
  float ripple = sin(r * 17. - time * 2.2) * .006 * hill;
  float turn = time * .06;
  vec3 h = hexagon(mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * q / cell);
  float live = 1. + .07 * sin(time * 1.7 + hash(floor(h.yz * 8. + .5)) * 6.28);
  float spike = (exp(-5.5 * sqrt(h.x * h.x + .003)) - .045) * 1.45;
  float y = sqrt(hill) * .2 + ripple + spike * pull * .95 * live * pow(hill, .8);
  // The spikes lean outwards, like the lines of a magnet
  return vec3(q * (1. - .12 * pull) * (1. + .4 * y * pull), y).xzy;
}`;

const liquidVertex = `${shared}
uniform float net; // rows of points
out vec2 spot;
out vec3 place;
void main() {
  // A square net, one strip for every row, pushed into a circle. The front row comes first,
  // so the card can skip everything that is hidden behind it.
  vec2 q = vec2(gl_VertexID / 2, int(net) - gl_InstanceID - gl_VertexID % 2) / net * 2. - 1.;
  spot = q * sqrt(1. - q.yx * q.yx * .5) * wide;
  place = lift(spot);
  place.y *= mirror;
  vec3 p = (place - eye) * camera();
  gl_Position = vec4(p.xy * 1.25 * 2. / reach() + vec2(0, .24) * p.z, p.z * 1.02 - .2, p.z);
}`;

const liquidFragment = `${shared}
in vec2 spot;
in vec3 place;
out vec4 color;

float strip(vec2 side, vec2 middle, vec2 large) {
  vec2 d = abs(side - middle) - large;
  return smoothstep(.09, -.03, max(d.x, d.y));
}

// The studio: a large lamp above and tall strips at the sides
vec3 studio(vec3 d) {
  vec3 light = vec3(.02, .022, .028) * (1. + d.y);
  if (d.y > .02) {
    vec2 top = d.xz / d.y - vec2(-.35, -.9);
    light += vec3(1., .97, .93) * 3. * strip(top, vec2(0), vec2(.8, .4)) * (.35 + .65 * smoothstep(-.8, .8, top.x));
  }
  vec2 side = vec2(atan(d.x, -d.z), d.y);
  light += glow * 7. * strip(side, vec2(1.5, .32), vec2(.13, .4));
  light += glow * 2.5 * strip(side, vec2(2.25, .3), vec2(.05, .45));
  light += mix(glow, vec3(.75, .85, 1.), .8) * 3.5 * strip(side, vec2(-1.55, .32), vec2(.1, .4));
  light += vec3(.8, .88, 1.) * 1.2 * strip(side, vec2(-2.3, .3), vec2(.05, .45));
  light += glow * .5 * smoothstep(1.3, 0., abs(side.x - 1.6)) * smoothstep(-.3, .5, d.y);
  return light;
}

void main() {
  const vec2 e = vec2(.0025, 0);
  vec3 n = normalize(cross(lift(spot + e.yx) - lift(spot - e.yx), lift(spot + e.xy) - lift(spot - e.xy)));
  vec3 to = normalize(vec3(place.x, place.y * mirror, place.z) - eye);
  float edge = pow(1. - max(dot(n, -to), 0.), 5.);
  // Less light between the spikes
  float deep = mix(1., smoothstep(.02, .6, place.y * mirror / (.12 + pull * .6)), pull * .8);
  vec3 c = studio(reflect(to, n)) * (.16 + .84 * edge) * (.15 + .85 * deep);
  c = pow(1. - exp(-c * 1.6), vec3(.4545));
  color = vec4(c, mirror > 0. ? 1. : .22 * exp(place.y * 2.5));
}`;

const plateVertex = `#version 300 es
void main() {
  // One triangle that is bigger than the screen
  gl_Position = vec4(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1., 0, 1);
}`;

const plateFragment = `${shared}
out vec4 color;
void main() {
  vec2 uv = (gl_FragCoord.xy / size - vec2(.5, .62)) * reach();
  vec3 to = camera() * vec3(uv / 1.25, 1);
  vec3 c = vec3(.006, .0065, .009);
  if (to.y < 0.) {
    vec3 p = eye - to * eye.y / to.y;
    float far = length(p.xz);
    vec3 plate = vec3(.02, .022, .028) * (.5 + 1.5 * exp(-far * far * .18));
    plate += glow * .05 * exp(-dot(p.xz - vec2(1.9, .1), p.xz - vec2(1.9, .1)) * .8);
    plate *= mix(.15, 1., smoothstep(wide * .75, wide * 1.6, far));
    c = mix(c, plate, exp(-far * .2));
  }
  color = vec4(pow(c, vec3(.4545)) + (hash(gl_FragCoord.xy) - .5) / 128., 1);
}`;

function makeProgram(vertex, fragment) {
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
  const at = name => gl.getUniformLocation(program, name);
  return { program, size: at("size"), time: at("time"), pull: at("pull"), glow: at("glow"), mirror: at("mirror"), net: at("net") };
}

// Weak is red, strong is blue-green
const lamps = [[0, [255, 72, 40]], [.35, [255, 150, 40]], [.7, [70, 215, 150]], [1, [60, 190, 255]]];

function lamp(level) {
  const i = Math.max(1, lamps.findIndex(([at]) => at >= level));
  const [from, a] = lamps[i - 1], [until, b] = lamps[i];
  const part = (level - from) / (until - from);
  return a.map((value, n) => value + (b[n] - value) * part);
}

let goal = 0, pull = 0, speed = 0, tint = 0;
let draw = () => {};

input.addEventListener("focus", () => { if (!input.value) note.textContent = describe({}, ""); });

input.addEventListener("input", () => {
  const result = judge(input.value);
  goal = result.level;
  // Every key gives the liquid a small push
  speed += .5;
  note.textContent = describe(result, input.value);
  form.style.setProperty("--glow", `rgb(${lamp(goal).map(Math.round).join(" ")})`);
  if (calm) {
    pull = tint = goal;
    draw();
  }
});

button.addEventListener("click", () => {
  const show = input.type === "password";
  input.type = show ? "text" : "password";
  button.textContent = show ? "Hide" : "Show";
});

if (gl) {
  const plate = makeProgram(plateVertex, plateFragment), liquid = makeProgram(liquidVertex, liquidFragment);
  let time = 0, last = 0;
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

  const use = spot => {
    gl.useProgram(spot.program);
    gl.uniform2f(spot.size, canvas.width, canvas.height);
    gl.uniform1f(spot.time, time);
    gl.uniform1f(spot.pull, Math.min(Math.max(pull, 0), 1.15));
    gl.uniform3f(spot.glow, ...lamp(Math.min(Math.max(tint, 0), 1)).map(value => (value / 255) ** 2.2));
  };

  draw = () => {
    gl.disable(gl.DEPTH_TEST);
    use(plate);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    // First upside down, as a weak mirror picture in the plate, then the liquid itself
    use(liquid);
    gl.enable(gl.DEPTH_TEST);
    for (const [mirror, net] of [[-1, 130], [1, 320]]) {
      gl.clear(gl.DEPTH_BUFFER_BIT);
      gl[mirror < 0 ? "enable" : "disable"](gl.BLEND);
      gl.uniform1f(liquid.mirror, mirror);
      gl.uniform1f(liquid.net, net);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, net * 2 + 2, net);
    }
  };

  const frame = now => {
    const passed = Math.min(Math.max(now - last, 0) / 1000, .05);
    last = now;
    time += passed;
    // Nobody is typing: the magnet plays a little
    const idle = !input.value && document.activeElement !== input;
    const aim = idle ? .34 - .34 * Math.cos(time * .7) : goal;
    speed += ((aim - pull) * 60 - speed * 7) * passed;
    pull += speed * passed;
    tint += (aim - tint) * (1 - Math.exp(-passed * 4));
    draw();
    requestAnimationFrame(frame);
  };

  new ResizeObserver(() => {
    if (!canvas.clientWidth || !canvas.clientHeight) return;
    const scale = Math.min(devicePixelRatio, 1.5);
    canvas.width = Math.round(canvas.clientWidth * scale);
    canvas.height = Math.round(canvas.clientHeight * scale);
    gl.viewport(0, 0, canvas.width, canvas.height);
    draw();
  }).observe(canvas);

  if (!calm) requestAnimationFrame(frame);
}
