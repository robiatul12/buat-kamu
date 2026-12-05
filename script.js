const slides = [
  {
    type: "image",
    src: "assets/foto1.jpeg",
    teks: "Hai cintaku! Makasih ya udah selalu ada dan bikin hari-hariku jauh lebih berwarna ✨"
  },
  {
    type: "video",
    src: "assets/video1.mp4",
    teks: "Setiap momen bareng kamu selalu jadi bagian favoritku. love you more💖"
  }
];

let currentSlide = 0;

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");

const openingScreen = document.getElementById("opening-screen");
const mainScreen = document.getElementById("main-screen");
const endingScreen = document.getElementById("ending-screen");

const bgMusic = document.getElementById("bg-music");
const photoDisplay = document.getElementById("photo-display");
const videoDisplay = document.getElementById("video-display");
const typingText = document.getElementById("typing-text");
const endingSubtext = document.getElementById("ending-subtext");

// Efek hujan hati & emoji lucu
function spawnHeart() {
  const emojis = ["💖", "✨", "🌸", "🥰", "💕"];
  const heart = document.createElement("div");
  heart.classList.add("falling-heart");
  heart.innerText = emojis[Math.floor(Math.random() * emojis.length)];
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = Math.random() * 2 + 3 + "s";
  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 5000);
}

// Efek mengetik otomatis (typewriter)
function typeWriter(text, index = 0) {
  if (index === 0) {
    typingText.innerHTML = "";
    nextBtn.classList.add("hidden");
  }

  if (index < text.length) {
    typingText.innerHTML += text.charAt(index);
    setTimeout(() => typeWriter(text, index + 1), 45);
  } else {
    nextBtn.innerText = currentSlide < slides.length - 1 ? "Lanjut ✨" : "Ada satu lagi... 💌";
    nextBtn.classList.remove("hidden");
  }
}

// Tombol "Buka Sekarang"
startBtn.addEventListener("click", () => {
  bgMusic.volume = 1.0;
  bgMusic.play().catch(err => console.log("Audio error:", err));

  openingScreen.classList.add("hidden");
  mainScreen.classList.remove("hidden");

  setInterval(spawnHeart, 500);
  loadSlide(0);
});

// Memuat slide (otomatis cek foto atau video)
function loadSlide(index) {
  const item = slides[index];
  videoDisplay.pause();

  if (item.type === "video") {
    photoDisplay.classList.add("hidden");
    videoDisplay.classList.remove("hidden");
    videoDisplay.muted = false;
    videoDisplay.volume = 1;
    bgMusic.volume = 0.3;
    videoDisplay.style.opacity = 0;

    setTimeout(() => {
      videoDisplay.src = item.src;
      videoDisplay.style.opacity = 1;
      videoDisplay.play().catch(err => console.log("Video error:", err));
      typeWriter(item.teks);
    }, 300);
  } else {
    videoDisplay.classList.add("hidden");
    photoDisplay.classList.remove("hidden");
    bgMusic.volume = 1;
    photoDisplay.style.opacity = 0;

    setTimeout(() => {
      photoDisplay.src = item.src;
      photoDisplay.style.opacity = 1;
      typeWriter(item.teks);
    }, 300);
  }
}

// Tombol "Lanjut"
nextBtn.addEventListener("click", () => {
  currentSlide++;
  if (currentSlide < slides.length) {
    loadSlide(currentSlide);
  } else {
    videoDisplay.pause();
    mainScreen.classList.add("hidden");
    endingScreen.classList.remove("hidden");
  }
});

// Tombol "Nggak" yang lari-lari saat disentuh/diklik
function moveNoButton() {
  const x = Math.random() * 160 - 80;
  const y = Math.random() * 160 - 80;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}
noBtn.addEventListener("mouseover", moveNoButton);
noBtn.addEventListener("click", moveNoButton);

// Tombol "Sayang Banget!"
yesBtn.addEventListener("click", () => {
  endingSubtext.innerHTML = "semoga kita lebih baik kedepannya";
  noBtn.style.display = "none";
  yesBtn.innerText = "Ulangi dari Awal 🔄";
  for (let i = 0; i < 20; i++) {
    setTimeout(spawnHeart, i * 100);
  }
  yesBtn.onclick = () => location.reload();
});