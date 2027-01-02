/*
  A soap film has no color of its own. Light comes back from its front and from its back,
  and the two waves cancel some colors: which ones depends only on the thickness.
  1. "flow" is a small picture that stores speed (x, y) and thickness (z). Every frame moves it a little.
     Thin parts rise, thick parts sink, and the pointer pushes.
  2. "colors" works out once which color every thickness has, one wavelength after another.
  3. "look" finds the color of every pixel in that list and adds the lamp.
*/

const canvas = document.querySelector("canvas");
const button = document.querySelector("#pause");
const gl = canvas.getContext("webgl2", { alpha: false, antialias: false });

const vertex = `#version 300 es
out vec2 uv;
void main() {
  // One triangle that is bigger than the screen
  uv = vec2(gl_VertexID == 1 ? 2. : 0., gl_VertexID == 2 ? 2. : 0.);
  gl_Position = vec4(uv * 2. - 1., 0, 1);
}`;

const flow = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 result;
uniform sampler2D film;
uniform float aspect, time, passed, first;
uniform vec4 hand; // place and speed of the pointer

float hash(vec2 p) {
  uvec2 q = uvec2(ivec2(p)) * uvec2(1597334677u, 3812015801u);
  return float(((q.x ^ q.y) * 1597334677u) >> 8) / 16777216.;
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y);
}

float hills(vec2 p) {
  return noise(p * 1.7 + vec2(time * .07, 0)) + .5 * noise(p * 3.9 - vec2(0, time * .11) + 20.) + .3 * noise(p * 9. + time * .15 + 50.);
}

// Gravity: thin at the top, thick at the bottom (in thousandths of a millimeter)
float rest(float y) { return mix(.95, .05, pow(y, .8)); }

void main() {
  vec2 p = vec2(uv.x * aspect, uv.y);
  vec4 here = texture(film, uv);

  // Walking around the hills instead of down: the film turns but never piles up
  float e = .01;
  vec2 swirl = vec2(hills(p + vec2(0, e)) - hills(p - vec2(0, e)), hills(p - vec2(e, 0)) - hills(p + vec2(e, 0))) / (2. * e);
  vec2 speed = swirl * .035 + here.xy;
  speed.y += (rest(uv.y) - here.z) * .28;

  vec4 before = texture(film, uv - speed * passed / vec2(aspect, 1));
  vec2 push = before.xy * exp(-passed * 1.1);
  vec2 away = p - vec2(hand.x * aspect, hand.y);
  push += hand.zw * exp(-dot(away, away) / .006) * min(passed * 9., 1.);

  float goal = rest(uv.y) + (noise(p * 2.6 + vec2(3, time * .09)) - .5) * .5;
  float thick = mix(before.z, goal, 1. - exp(-passed * .1));
  if (first > .5) { push = vec2(0); thick = goal; }
  result = vec4(push, max(thick, .01), 1);
}`;

// Thicknesses from 0 to 1.6, from left to right
const colors = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;

void main() {
  float thick = uv.x * 1.6;
  vec3 sum = vec3(0), all = vec3(0);
  for (float i = 0.; i < 28.; i++) {
    float wave = 400. + i * 11.;
    vec3 eye = vec3(
      exp(-pow((wave - 600.) / 62., 2.)) + .22 * exp(-pow((wave - 440.) / 22., 2.)),
      exp(-pow((wave - 548.) / 58., 2.)),
      exp(-pow((wave - 455.) / 40., 2.)));
    // The way through the film and back, counted in waves. 1.33 is water.
    float back = sin(6.28318 * 1.33 * thick * 1000. / wave);
    sum += eye * back * back;
    all += eye;
  }
  vec3 c = sum / all;
  // Real eyes mix the three a little, so no color is ever pure
  c = mix(vec3(dot(c, vec3(.3, .55, .15))), c, .78);
  color = vec4(c * vec3(1.04, .95, 1.02), 1);
}`;

const look = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;
uniform sampler2D film, list;
uniform float aspect;

void main() {
  vec3 c = texture(list, vec2(texture(film, uv).z / 1.6, .5)).rgb;
  // A large soft lamp on the upper left
  vec2 p = vec2((uv.x - .5) * aspect, uv.y - .5) - vec2(-.25, .15);
  c = pow(c * (.5 + .75 * exp(-dot(p, p) * 1.3)), vec3(1.15));
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  color = vec4(c + (grain - .5) / 128., 1);
}`;

function makeProgram(source) {
  const program = gl.createProgram();
  for (const [type, text] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, source]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, text);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) || "The shader did not compile");
  }
  return { program, at: name => gl.getUniformLocation(program, name) };
}

function startFilm() {
  const moving = makeProgram(flow), showing = makeProgram(look);
  let films = [], wide = 0, high = 0, time = Math.random() * 100, last = 0;
  let playing = !matchMedia("(prefers-reduced-motion: reduce)").matches, asked = false;
  const hand = { x: .5, y: .5, goX: 0, goY: 0, when: 0 };

  function makePicture(w, h) {
    const texture = gl.createTexture(), target = gl.createFramebuffer();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA16F, w, h);
    for (const name of ["MIN_FILTER", "MAG_FILTER"]) gl.texParameteri(gl.TEXTURE_2D, gl[`TEXTURE_${name}`], gl.LINEAR);
    for (const name of ["WRAP_S", "WRAP_T"]) gl.texParameteri(gl.TEXTURE_2D, gl[`TEXTURE_${name}`], gl.CLAMP_TO_EDGE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, target);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    return { texture, target };
  }

  const list = makePicture(1024, 1);
  gl.useProgram(makeProgram(colors).program);
  gl.viewport(0, 0, 1024, 1);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D, list.texture);
  gl.activeTexture(gl.TEXTURE0);
  gl.useProgram(showing.program);
  gl.uniform1i(showing.at("list"), 1);

  function move(passed, first = 0) {
    time += passed;
    const [from, to] = films;
    gl.useProgram(moving.program);
    gl.bindFramebuffer(gl.FRAMEBUFFER, to.target);
    gl.viewport(0, 0, wide, high);
    gl.bindTexture(gl.TEXTURE_2D, from.texture);
    gl.uniform1f(moving.at("aspect"), wide / high);
    gl.uniform1f(moving.at("time"), time);
    gl.uniform1f(moving.at("passed"), passed);
    gl.uniform1f(moving.at("first"), first);
    gl.uniform4f(moving.at("hand"), hand.x, hand.y, hand.goX, hand.goY);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    films.reverse();
  }

  function show() {
    gl.useProgram(showing.program);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.bindTexture(gl.TEXTURE_2D, films[0].texture);
    gl.uniform1f(showing.at("aspect"), canvas.width / canvas.height);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function frame(now) {
    asked = false;
    if (!playing) return;
    const passed = Math.min(Math.max(now - last, 0) / 1000, .04);
    last = now;
    if (now - hand.when > 60) hand.goX = hand.goY = 0;
    move(passed);
    show();
    ask();
  }

  function ask() {
    if (asked || !playing) return;
    asked = true;
    requestAnimationFrame(frame);
  }

  canvas.addEventListener("pointermove", event => {
    const x = event.offsetX / canvas.clientWidth, y = 1 - event.offsetY / canvas.clientHeight;
    const passed = Math.max(event.timeStamp - hand.when, 8) / 1000;
    // A pointer that has just arrived has no speed yet
    const known = passed < .15;
    const limit = value => Math.min(Math.max(value, -1.2), 1.2);
    hand.goX = known ? limit((x - hand.x) * canvas.clientWidth / canvas.clientHeight / passed) : 0;
    hand.goY = known ? limit((y - hand.y) / passed) : 0;
    hand.x = x;
    hand.y = y;
    hand.when = event.timeStamp;
  });

  function label() {
    button.textContent = playing ? "Pause" : "Play";
  }

  button.addEventListener("click", () => {
    playing = !playing;
    label();
    last = performance.now();
    ask();
  });

  new ResizeObserver(() => {
    if (!canvas.clientWidth || !canvas.clientHeight) return;
    const scale = Math.min(devicePixelRatio, 1.5);
    canvas.width = Math.round(canvas.clientWidth * scale);
    canvas.height = Math.round(canvas.clientHeight * scale);
    for (const film of films) {
      gl.deleteTexture(film.texture);
      gl.deleteFramebuffer(film.target);
    }
    const shrink = Math.min(1, 560 / Math.max(canvas.clientWidth, canvas.clientHeight));
    wide = Math.round(canvas.clientWidth * shrink);
    high = Math.round(canvas.clientHeight * shrink);
    films = [makePicture(wide, high), makePicture(wide, high)];
    // Four seconds in advance, so the film already has its swirls
    move(0, 1);
    for (let i = 0; i < 120; i++) move(1 / 30);
    show();
    ask();
  }).observe(canvas);

  label();
}

// The film needs pictures with decimal numbers
if (gl && (gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float"))) startFilm();
else button.hidden = canvas.hidden = true;
