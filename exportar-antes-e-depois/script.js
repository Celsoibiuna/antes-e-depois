const caseGrid = document.querySelector("#comparison-cases");
const cardTemplate = document.querySelector("#comparison-card");

for (let caseNumber = 1; caseNumber <= 6; caseNumber += 1) {
  const caseLabel = `Caso ${String(caseNumber).padStart(2, "0")}`;
  const card = cardTemplate.content.cloneNode(true);
  const title = card.querySelector(".case-title");
  const stage = card.querySelector(".comparison-stage");
  const afterImage = card.querySelector(".comparison-after");
  const beforeImage = card.querySelector(".comparison-before .comparison-image");
  const slider = card.querySelector(".comparison-control");

  title.textContent = caseLabel;
  afterImage.src = `./assets/caso-${String(caseNumber).padStart(2, "0")}-depois.webp`;
  afterImage.alt = `${caseLabel}, depois`;
  beforeImage.src = `./assets/caso-${String(caseNumber).padStart(2, "0")}-antes.webp`;
  beforeImage.alt = `${caseLabel}, antes`;
  slider.setAttribute("aria-label", `Comparar antes e depois do ${caseLabel}`);

  const updatePosition = () => {
    const position = `${slider.value}%`;
    stage.style.setProperty("--position", position);
    slider.setAttribute("aria-valuetext", `${position} da imagem antes visível`);
  };

  slider.addEventListener("input", updatePosition);
  updatePosition();
  caseGrid.append(card);
}
