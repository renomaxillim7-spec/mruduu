const petalsContainer = document.getElementById("petals-container");
const openSeal = document.getElementById("open-seal");
const letterWrap = document.querySelector(".letter-wrap");
const letterPaper = document.getElementById("letter-paper");

function spawnPetal() {
  const petal = document.createElement("span");
  const petals = ["love", "xo", "petal", "miss you", "always"];

  petal.className = "petal";
  petal.textContent = petals[Math.floor(Math.random() * petals.length)];
  petal.style.left = `${Math.random() * 100}vw`;
  petal.style.animationDuration = `${Math.random() * 6 + 9}s`;
  petal.style.setProperty("--sway", `${Math.random() * 120 - 60}px`);

  petalsContainer.appendChild(petal);
  setTimeout(() => petal.remove(), 16000);
}

function createSparkBurst() {
  const sealBox = openSeal.getBoundingClientRect();
  const paperBox = letterPaper.getBoundingClientRect();
  const centerX = sealBox.left + sealBox.width / 2 - paperBox.left;
  const centerY = sealBox.top + sealBox.height / 2 - paperBox.top;

  for (let i = 0; i < 18; i++) {
    const spark = document.createElement("span");
    const angle = (Math.PI * 2 * i) / 18;
    const distance = 42 + Math.random() * 56;

    spark.className = "spark";
    spark.style.left = `${centerX}px`;
    spark.style.top = `${centerY}px`;
    spark.style.setProperty("--x", `${Math.cos(angle) * distance}px`);
    spark.style.setProperty("--y", `${Math.sin(angle) * distance}px`);

    letterPaper.appendChild(spark);
    setTimeout(() => spark.remove(), 1000);
  }
}

function openLetter() {
  if (letterWrap.classList.contains("opened")) return;

  letterWrap.classList.add("opened");
  createSparkBurst();
  letterPaper.scrollIntoView({ behavior: "smooth", block: "start" });
}

openSeal.addEventListener("click", openLetter);

setInterval(spawnPetal, 1200);
for (let i = 0; i < 8; i++) {
  setTimeout(spawnPetal, i * 260);
}
