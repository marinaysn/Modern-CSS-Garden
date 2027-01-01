const stage = document.querySelector(".stage");
const compare = document.querySelector(".compare");
const after = document.querySelector(".after");
const grades = [...document.querySelectorAll('input[name="grade"]')];
const names = { amber: "Amber", aurora: "Aurora", silver: "Silver" };

function render() {
  const value = Number(compare.value);
  const grade = names[grades.find(radio => radio.checked)?.value] ?? "Amber";

  stage.style.setProperty("--split", value + "%");
  after.textContent = grade;
  compare.setAttribute("aria-valuetext", value + "% original, " + (100 - value) + "% " + grade);
}

compare.addEventListener("input", render);
grades.forEach(radio => radio.addEventListener("change", render));
render();
