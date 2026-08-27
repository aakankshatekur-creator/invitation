"use strict";

const ceremonyDate = new Date(2026, 7, 31, 4, 45, 0);

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");
const countdownMessage = document.getElementById("countdown-message");

function addLeadingZero(value) {
  return String(value).padStart(2, "0");
}

function updateCountdown() {
  const currentTime = new Date();
  const difference = ceremonyDate.getTime() - currentTime.getTime();

  if (difference <= 0) {
    daysElement.textContent = "00";
    hoursElement.textContent = "00";
    minutesElement.textContent = "00";
    secondsElement.textContent = "00";

    countdownMessage.textContent =
      "Our special celebration has arrived!";

    return;
  }

  const totalSeconds = Math.floor(difference / 1000);

  const days = Math.floor(totalSeconds / 86400);

  const hours = Math.floor(
    (totalSeconds % 86400) / 3600
  );

  const minutes = Math.floor(
    (totalSeconds % 3600) / 60
  );

  const seconds = totalSeconds % 60;

  daysElement.textContent = addLeadingZero(days);
  hoursElement.textContent = addLeadingZero(hours);
  minutesElement.textContent = addLeadingZero(minutes);
  secondsElement.textContent = addLeadingZero(seconds);
}

updateCountdown();

setInterval(updateCountdown, 1000);

/* Gallery slider */

const galleryTrack = document.getElementById("galleryTrack");
const galleryImages = document.querySelectorAll(".gallery-image");
const previousButton = document.getElementById("previousButton");
const nextButton = document.getElementById("nextButton");
const galleryDotsContainer = document.getElementById("galleryDots");

let currentSlide = 0;

function createGalleryDots() {
  galleryImages.forEach((_, index) => {
    const dot = document.createElement("button");

    dot.type = "button";
    dot.className = "gallery-dot";
    dot.setAttribute(
      "aria-label",
      `View gallery photo ${index + 1}`
    );

    dot.addEventListener("click", () => {
      currentSlide = index;
      updateGallery();
    });

    galleryDotsContainer.appendChild(dot);
  });
}

function updateGallery() {
  galleryTrack.style.transform =
    `translateX(-${currentSlide * 100}%)`;

  const dots = document.querySelectorAll(".gallery-dot");

  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === currentSlide);
  });
}

previousButton.addEventListener("click", () => {
  currentSlide =
    currentSlide === 0
      ? galleryImages.length - 1
      : currentSlide - 1;

  updateGallery();
});

nextButton.addEventListener("click", () => {
  currentSlide =
    currentSlide === galleryImages.length - 1
      ? 0
      : currentSlide + 1;

  updateGallery();
});

createGalleryDots();
updateGallery();

/* Automatically change gallery photo every five seconds */

setInterval(() => {
  currentSlide =
    currentSlide === galleryImages.length - 1
      ? 0
      : currentSlide + 1;

  updateGallery();
}, 5000);

/* RSVP form */

const rsvpForm = document.getElementById("rsvpForm");
const formMessage = document.getElementById("formMessage");

rsvpForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const guestName =
    document.getElementById("guestName").value.trim();

  const attendance =
    document.getElementById("attendance").value;

  if (!guestName || !attendance) {
    formMessage.textContent =
      "Please enter your name and select an attendance option.";

    return;
  }

  if (attendance === "yes") {
    formMessage.textContent =
      `Thank you, ${guestName}! We are excited to celebrate with you.`;
  } else {
    formMessage.textContent =
      `Thank you for responding, ${guestName}. We will miss you.`;
  }

  rsvpForm.reset();
});

/* Reveal sections while scrolling */

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries, intersectionObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        intersectionObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12
  }
);

revealElements.forEach((element) => {
  observer.observe(element);
});