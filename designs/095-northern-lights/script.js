// marina
// A curtain of light is a row of thin strips. Each strip only needs to know its number.
for (const curtain of document.querySelectorAll(".curtain")) {
  for (let n = 0; n < 40; n++) {
    const strip = document.createElement("i");
    strip.style.setProperty("--n", n);
    strip.style.setProperty("--dice", Math.random()); // for the flicker
    curtain.append(strip);
  }
}
// end marina
