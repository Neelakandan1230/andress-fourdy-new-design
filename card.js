const contents = document.querySelectorAll(".content");
const images = document.querySelectorAll(".image-stack img");

window.addEventListener("scroll", () => {
  const triggerPoint = window.innerHeight / 2;
  let activeIndex = 0;

  contents.forEach((content, index) => {
    const rect = content.getBoundingClientRect();
    if (rect.top <= triggerPoint && rect.bottom >= triggerPoint) {
      activeIndex = index;
    }
  });

  // Update content
  contents.forEach((content, index) => {
    content.classList.toggle("active", index === activeIndex);
  });

  // Update image
  images.forEach((img, index) => {
    img.classList.toggle("active", index === activeIndex);
  });
});
