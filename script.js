const yesBtn = document.getElementById("yesBtn");
const letter = document.getElementById("letter");
const music = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");

let isPlaying = false;

yesBtn.addEventListener("click", () => {
  letter.style.display = "flex";
  letter.scrollIntoView({ behavior: "smooth" });

  if (!isPlaying) {
    music.play();
    isPlaying = true;
    musicToggle.textContent = "🔊";
  }

  // Heart burst
  for (let i = 0; i < 15; i++) {
    createHeart();
  }
});

musicToggle.addEventListener("click", () => {
  if (isPlaying) {
    music.pause();
    musicToggle.textContent = "🔇";
  } else {
    music.play();
    musicToggle.textContent = "🔊";
  }
  isPlaying = !isPlaying;
});

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "💗";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.top = "70vh";
  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 1200);
}
