const sliderContainers = document.querySelectorAll(".slider-container");

sliderContainers.forEach((container) => {

  const movieRow = container.querySelector(
    ".movie-row"
  ) as HTMLDivElement;

  const leftBtn = container.querySelector(
    ".left-btn"
  ) as HTMLButtonElement;

  const rightBtn = container.querySelector(
    ".right-btn"
  ) as HTMLButtonElement;

  rightBtn.addEventListener("click", () => {
    movieRow.scrollLeft += 400;
  });

  leftBtn.addEventListener("click", () => {
    movieRow.scrollLeft -= 400;
  });

});