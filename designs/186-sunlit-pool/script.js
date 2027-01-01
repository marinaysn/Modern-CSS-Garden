/*
  The bright net on a pool floor is called a caustic. Waves work like lenses:
  they bend the sunlight, and where many rays meet, the floor gets bright.

  This does the same in two steps:
  1. LIGHT: a fine grid of sun rays goes through the waves and lands on the floor.
     A grid cell that got smaller holds the same light, so it is brighter.
  2. VIEW: draws the tiles, multiplied by that light, as seen through the waves.
*/

const canvas = document.querySelector("canvas");
const pauseButton = document.querySelector("#pause");
const gl = canvas.getContext("webgl2", { alpha: false, antialias: false });

const UNIT = 200;  // CSS pixels in one unit of the pool
const GRID = 320;  // cells of light in each direction
const LIGHT = 1024; // size of the light picture
const EDGE = 0.7;  // the light picture is this much bigger than the screen, in units
const DROPS = 10;

/* ---------- Shaders ---------- */

// The slope of the water at a place. Both steps use it.
const water = `#version 300 es
precision highp float;
uniform vec2 size;
uniform float time;
uniform vec4 drops[${DROPS}]; // x, y, start time, strength

vec2 slope(vec2 p) {
  vec2 sum = vec2(0);
  // Twelve small waves. The golden angle (2.4) spreads their directions evenly.
  for (float i = 0.; i < 12.; i++) {
    float k = 4.5 + i * 1.15;
    vec2 way = vec2(cos(i * 2.4), sin(i * 2.4));
    sum += way * cos(dot(way, p) * k + time * sqrt(k) * .55 + i * i * 1.7) / k;
  }
  sum *= .33;
  // Rings around every drop: they travel out and fade
  for (int i = 0; i < ${DROPS}; i++) {
    float age = time - drops[i].z;
    if (age < 0. || age > 5.) continue;
    vec2 away = p - drops[i].xy;
    float far = length(away) + .0001, ring = far - age * .75;
    sum += away / far * drops[i].w * cos(ring * 24.) * exp(-ring * ring * 26. - age * .9);
  }
  return sum;
}`;

const lightVertex = `${water}
out vec2 start;
void main() {
  // No buffers: the corner is counted from the number of the vertex
  int cell = gl_VertexID / 6, corner = gl_VertexID % 6;
  vec2 at = vec2(cell % ${GRID}, cell / ${GRID});
  at += vec2(corner == 1 || corner == 3 || corner == 4, corner == 2 || corner == 4 || corner == 5);
  start = (at / ${GRID}. - .5) * (size + 2. * ${EDGE});
  vec2 landed = start + slope(start);
  gl_Position = vec4(landed / (size / 2. + ${EDGE}), 0, 1);
}`;

const lightFragment = `${water}
in vec2 start;
out vec4 color;
void main() {
  // How much water surface sends its light to this pixel?
  vec2 a = dFdx(start), b = dFdy(start), pixel = (size + 2. * ${EDGE}) / ${LIGHT}.;
  float light = abs(a.x * b.y - a.y * b.x) / (pixel.x * pixel.y);
  color = vec4(vec3(min(light, 6.) * .1), 1);
}`;

const viewVertex = `#version 300 es
void main() { gl_Position = vec4(gl_VertexID == 1 ? 3 : -1, gl_VertexID == 2 ? 3 : -1, 0, 1); }`;

const viewFragment = `${water}
uniform vec2 pixels;
uniform sampler2D light;
out vec4 color;

float random(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
// The sun is a disc, not a point, so its light is never fully sharp.
// Smaller copies of the picture (mipmaps) are a cheap blur.
float lightAt(vec2 p) {
  p = p / (size + 2. * ${EDGE}) + .5;
  return textureLod(light, p, 1.2).r * 6. + textureLod(light, p, 2.6).r * 4.;
}

void main() {
  vec2 p = (gl_FragCoord.xy / pixels - .5) * size;
  vec2 tilt = slope(p);
  vec2 floorAt = p + tilt * .45; // the waves bend what we see, too

  // Small tiles: every one has its own shade, with pale lines between them
  vec2 place = floorAt / .17, tile = floor(place), inside = abs(fract(place) - .5);
  float shade = random(tile), soft = fwidth(place.x) * 1.2;
  float line = smoothstep(.455 - soft, .455 + soft, max(inside.x, inside.y));
  vec3 paint = mix(vec3(.10, .47, .58), vec3(.27, .69, .74), shade);
  if (random(tile + 7.) > .93) paint = vec3(.05, .31, .50);
  paint = mix(paint, vec3(.58, .80, .80), line * .75);

  // Water bends blue a little more than red, which gives thin colored edges
  vec2 shift = tilt * .05;
  vec3 sun = vec3(lightAt(floorAt - shift), lightAt(floorAt), lightAt(floorAt + shift));
  color.rgb = paint * (vec3(.26, .42, .48) + sun * vec3(.56, .53, .45));

  // The bright sky on the steep sides of the waves
  float glint = smoothstep(.10, .42, dot(tilt, vec2(-.55, .83)));
  color.rgb += glint * vec3(.20, .27, .30);

  // Softer whites, like film
  color.rgb = 1. - exp(-color.rgb * 1.55);
  color.a = 1.;
}`;

/* ---------- WebGL setup ---------- */

function program(vertex, fragment) {
  const made = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
    gl.attachShader(made, shader);
  }
  gl.linkProgram(made);
  if (!gl.getProgramParameter(made, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(made));
  const at = name => gl.getUniformLocation(made, name);
  return { made, size: at("size"), time: at("time"), drops: at("drops"), pixels: at("pixels") };
}

function startWater() {
  const lightStep = program(lightVertex, lightFragment);
  const viewStep = program(viewVertex, viewFragment);

  // Step 1 draws into this picture. Half floats keep the soft parts smooth.
  const fine = gl.getExtension("EXT_color_buffer_float");
  const picture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, picture);
  gl.texStorage2D(gl.TEXTURE_2D, 4, fine ? gl.RGBA16F : gl.RGBA8, LIGHT, LIGHT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const target = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, target);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, picture, 0);
  gl.blendFunc(gl.ONE, gl.ONE); // light that lands on light adds up

  const drops = new Float32Array(DROPS * 4).fill(-99);
  let next = 0, time = 20, last = 0, running = false;

  function use(step) {
    gl.useProgram(step.made);
    gl.uniform2f(step.size, canvas.clientWidth / UNIT, canvas.clientHeight / UNIT);
    gl.uniform1f(step.time, time);
    gl.uniform4fv(step.drops, drops);
  }

  function draw() {
    use(lightStep);
    gl.bindFramebuffer(gl.FRAMEBUFFER, target);
    gl.viewport(0, 0, LIGHT, LIGHT);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.drawArrays(gl.TRIANGLES, 0, GRID * GRID * 6);
    gl.disable(gl.BLEND);
    gl.generateMipmap(gl.TEXTURE_2D);

    use(viewStep);
    gl.uniform2f(viewStep.pixels, canvas.width, canvas.height);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function frame(now) {
    if (!running) return;
    time += Math.min((now - last) / 1000, 0.05);
    last = now;
    draw();
    requestAnimationFrame(frame);
  }

  function run(on) {
    pauseButton.setAttribute("aria-pressed", String(!on));
    if (on && !running) {
      last = performance.now();
      requestAnimationFrame(frame);
    }
    running = on;
  }

  // x and y in CSS pixels from the top left of the water
  function drop(x, y, strength) {
    drops.set([
      (x - canvas.clientWidth / 2) / UNIT,
      (canvas.clientHeight / 2 - y) / UNIT,
      time,
      strength,
    ], next * 4);
    next = (next + 1) % DROPS;
  }

  new ResizeObserver(() => {
    const sharp = Math.min(devicePixelRatio, 1.5);
    canvas.width = Math.max(1, canvas.clientWidth * sharp);
    canvas.height = Math.max(1, canvas.clientHeight * sharp);
    draw();
  }).observe(canvas);

  // A moving pointer leaves small rings, a press makes a big one
  let lastX = 0, lastY = 0;
  canvas.addEventListener("pointermove", event => {
    if (!running || Math.hypot(event.offsetX - lastX, event.offsetY - lastY) < 55) return;
    lastX = event.offsetX;
    lastY = event.offsetY;
    drop(lastX, lastY, 0.035);
  });
  canvas.addEventListener("pointerdown", event => {
    run(true);
    drop(event.offsetX, event.offsetY, 0.1);
  });

  document.querySelector("#drop").addEventListener("click", () => {
    run(true);
    drop(canvas.clientWidth * (0.2 + Math.random() * 0.6), canvas.clientHeight * (0.2 + Math.random() * 0.45), 0.11);
  });
  pauseButton.addEventListener("click", () => run(!running));

  run(!matchMedia("(prefers-reduced-motion: reduce)").matches);
}

if (gl) startWater();
else document.querySelectorAll("button").forEach(button => { button.hidden = true; });
