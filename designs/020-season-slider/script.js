const slider = document.querySelector("#season");
const comparison = document.querySelector(".comparison");
const output = document.querySelector("output");

function updateSeason() {
  comparison.style.setProperty("--reveal", `${slider.value}%`);
  output.value = `${slider.value}%`;
}

slider.addEventListener("input", updateSeason);
updateSeason();
