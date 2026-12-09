const cover = document.querySelector(".cover");
const backCover = document.querySelector(".back-cover");
const spreads = document.querySelectorAll(".spread");
const prevButton = document.getElementById("prev");
const nextButton = document.getElementById("next");
const contentsButton = document.getElementById("contents");
const closeButton = document.getElementById("close");

let current = 0;

function showSpread(number) {
  current = number;
  spreads.forEach(function (spread, index) {
    spread.classList.toggle("active", index === number);
  });
  prevButton.disabled = number === 0;
  nextButton.disabled = number === spreads.length - 1;
}

function scrollToSpread(number) {
  if (window.innerWidth <= 700) {
    spreads[number].scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

cover.addEventListener("click", function (event) {
  event.preventDefault();
  document.body.classList.add("open");
  showSpread(0);
  window.scrollTo(0, 0);
});

closeButton.addEventListener("click", function () {
  document.body.classList.remove("open");
  document.body.classList.add("closed");
  window.scrollTo(0, 0);
});

backCover.addEventListener("click", function (event) {
  event.preventDefault();
  document.body.classList.remove("closed");
});

prevButton.addEventListener("click", function () {
  showSpread(current - 1);
});

nextButton.addEventListener("click", function () {
  showSpread(current + 1);
});

contentsButton.addEventListener("click", function () {
  showSpread(0);
  scrollToSpread(0);
});

document.querySelectorAll("[data-go]").forEach(function (link) {
  link.addEventListener("click", function (event) {
    event.preventDefault();
    const number = Number(link.dataset.go);
    showSpread(number);
    scrollToSpread(number);
  });
});
