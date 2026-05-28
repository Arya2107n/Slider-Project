"use strict";
const sliderContainers = document.querySelectorAll(".slider-container");
sliderContainers.forEach((container) => {
    const movieRow = container.querySelector(".movie-row");
    const leftBtn = container.querySelector(".left-btn");
    const rightBtn = container.querySelector(".right-btn");
    rightBtn.addEventListener("click", () => {
        movieRow.scrollLeft += 400;
    });
    leftBtn.addEventListener("click", () => {
        movieRow.scrollLeft -= 400;
    });
});
