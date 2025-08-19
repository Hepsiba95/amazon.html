let img = document.getElementById("bannerImage"); // ✅ match the HTML
let nextBtn = document.getElementById("nextBtn");
let prevBtn = document.getElementById("prevBtn");

// list of images for the slider
let images = ["amazon2.jpg", "amazon3.jpg", "wallpaper.jpg"];
let index = 0;

// Next button click
nextBtn.addEventListener("click", function() {
  index = (index + 1) % images.length; // cycle forward
  img.src = images[index];
});

// Prev button click
prevBtn.addEventListener("click", function() {
  index = (index - 1 + images.length) % images.length; // cycle backward
  img.src = images[index];
});
let currentIndex = 0;

function scrollLeft() {
    const container = document.querySelector('.image-container');
    const images = document.querySelectorAll('.image-container img');
    const maxScroll = images.length - 1;

    if (currentIndex > 0) {
        currentIndex--;
    } else {
        currentIndex = maxScroll;
    }

    container.style.transform = `translateX(-${currentIndex * 220}px)`; // 220px includes margin and image width
}

function scrollRight() {
    const container = document.querySelector('.image-container');
    const images = document.querySelectorAll('.image-container img');
    const maxScroll = images.length - 1;

    if (currentIndex < maxScroll) {
        currentIndex++;
    } else {
        currentIndex = 0;
    }

    container.style.transform = `translateX(-${currentIndex * 220}px)`; // 220px includes margin and image width
}
