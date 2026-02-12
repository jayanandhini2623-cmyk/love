// ========================= Page Navigation =========================
function goNextPage() {
  window.location.href = "anniversary.html";
}

function goMemories() {
  window.location.href = "memories.html";
}

// ========================= FRONT PAGE =========================
if (document.body.classList.contains("front-page")) {
  const frontHearts = document.querySelector(".hearts-container");

  function createHeart() {
    if (!frontHearts) return;

    const heart = document.createElement("div");
    heart.classList.add("heart");

    // "Kutty kutty" size: 5px to 15px
    const size = Math.random() * 10 + 5;
    heart.style.width = size + "px";
    heart.style.height = size + "px";

    // Random position
    heart.style.left = Math.random() * 100 + "vw";

    // Smooth floating duration: 6s to 12s
    heart.style.animationDuration = Math.random() * 6 + 6 + "s";

    // Slight transparency variation
    heart.style.opacity = Math.random() * 0.5 + 0.5;

    frontHearts.appendChild(heart);
    setTimeout(() => heart.remove(), 12000); // Remove after animation
  }

  // Initial batch
  for (let i = 0; i < 30; i++) createHeart();
  // Continuous stream
  setInterval(createHeart, 300);

  document.addEventListener("mousemove", (e) => {
    const trail = document.createElement("div");
    trail.classList.add("heart");

    const size = Math.random() * 8 + 4; // Smaller trail hearts
    trail.style.width = size + "px";
    trail.style.height = size + "px";
    trail.style.left = e.clientX + "px";
    trail.style.top = e.clientY + "px";
    trail.style.opacity = 0.7;
    trail.style.animation = "none"; // Disable float animation for trail
    trail.style.transform = "rotate(45deg)";

    frontHearts.appendChild(trail);

    setTimeout(() => {
      trail.style.transition = "all 1s ease-out";
      trail.style.opacity = 0;
      trail.style.transform = "translateY(-20px) rotate(45deg) scale(1.2)";
    }, 50);

    setTimeout(() => trail.remove(), 1000);
  });
}

// ========================= ANNIVERSARY PAGE =========================
if (document.body.classList.contains("anniversary-page")) {
  const annHearts = document.querySelector(".hearts-container");

  function createAnniversaryHeart() {
    if (!annHearts) return;

    const heart = document.createElement("div");
    heart.classList.add("heart");

    // Same "kutty kutty" size logic
    const size = Math.random() * 10 + 5;
    heart.style.width = size + "px";
    heart.style.height = size + "px";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 6 + 6 + "s";
    heart.style.opacity = Math.random() * 0.5 + 0.5;

    annHearts.appendChild(heart);
    setTimeout(() => heart.remove(), 12000);
  }

  setInterval(createAnniversaryHeart, 300);



  // Envelope → Heart → Text
  document.addEventListener("DOMContentLoaded", () => {
    const envelope = document.getElementById("envelope");
    const letterHeart = document.getElementById("letterHeart");
    const loveText = document.getElementById("loveText");

    if (!envelope || !letterHeart || !loveText) return;

    envelope.addEventListener("click", () => {
      envelope.classList.add("open");
      setTimeout(() => letterHeart.classList.add("show"), 600);
    });

    letterHeart.addEventListener("click", () => {
      loveText.classList.add("show");
    });
  });
}

// ========================= MEMORIES PAGE =========================
if (document.body.classList.contains("memories-page")) {
  const gallery = document.getElementById("gallery");

  const images = [
    "img1.jpg", "img2.jpg", "img3.jpg", "img4.jpg", "img5.jpg",
    "img6.jpg", "img7.jpg", "img8.jpg", "img9.jpg", "img10.jpg"
  ];

  images.forEach(name => {
    const img = document.createElement("img");
    img.src = `assets/images/${name}`;
    gallery.appendChild(img);
  });

  const music = document.getElementById("bg-music");
  const btn = document.getElementById("music-toggle");

  if (music && btn) {
    btn.addEventListener("click", () => {
      if (music.paused) {
        music.play();
        btn.textContent = "Pause Music";
      } else {
        music.pause();
        btn.textContent = "Play Music";
      }
    });
  }
}

// ========================= GAMES PAGE =========================
if (document.body.classList.contains("games-page")) {
  const gamesMenu = document.getElementById("gamesMenu");
  const gameDisplay = document.getElementById("gameDisplay");
  const backBtn = document.getElementById("backBtn");

  // Balloon Pop
  const NAME = "NANDHINIBHUVA".split("");
  let revealed = [];

  function openBalloonGame() {
    gamesMenu.style.display = "none";
    gameDisplay.style.display = "block";
    backBtn.style.display = "inline-block";

    gameDisplay.innerHTML = `
      <h2 style="text-align:center;">🎈 Balloon Pop Game</h2>
      <p style="text-align:center; font-family:'JetBrains Mono', monospace;">
        Pop correct balloons to reveal: NANDHINI + BHUVA
      </p>
      <h3 id="revealText" style="text-align:center; letter-spacing:6px; margin:15px 0;">
        ${"_ ".repeat(NAME.length)}
      </h3>
      <div id="balloonGameArea"></div>
    `;

    revealed = Array(NAME.length).fill("_");
    startBalloons();
  }

  function startBalloons() {
    const area = document.getElementById("balloonGameArea");
    area.innerHTML = "";

    const interval = setInterval(() => {
      const balloon = document.createElement("div");
      balloon.className = "balloon";
      balloon.style.left = Math.random() * 90 + "%";

      const isCorrect = Math.random() < 0.3;
      const letter = isCorrect ? NAME[revealed.indexOf("_")] : String.fromCharCode(65 + Math.floor(Math.random() * 26));
      balloon.dataset.letter = letter;

      balloon.innerHTML = `<span style="position:absolute; bottom:10px; width:100%; text-align:center; font-weight:bold; color:#fff;">${letter}</span>`;

      balloon.onclick = () => {
        if (NAME.includes(letter)) {
          const idx = NAME.findIndex((l, i) => l === letter && revealed[i] === "_");
          if (idx !== -1) {
            revealed[idx] = letter;
            document.getElementById("revealText").innerText = revealed.join(" ");
          }
        }
        balloon.remove();
        if (!revealed.includes("_")) {
          clearInterval(interval);
          setTimeout(() => alert("🎉 You Won! Names Revealed 💖"), 300);
        }
      };

      area.appendChild(balloon);
      let pos = 0;
      const floatInterval = setInterval(() => {
        pos += 2;
        balloon.style.bottom = pos + "px";
        if (pos > 300) clearInterval(floatInterval);
      }, 50);

      setTimeout(() => balloon.remove(), 6000);
    }, 800);
  }

  // Photo Puzzle
  const PUZZLE_IMG = "puzzle.jpg";
  const SIZE = 3;
  let firstTile = null;

  function openPuzzleGame() {
    gamesMenu.style.display = "none";
    gameDisplay.style.display = "block";
    backBtn.style.display = "inline-block";

    gameDisplay.innerHTML = `
      <h2 style="text-align:center;">🧩 Photo Puzzle Game</h2>
      <p style="text-align:center; font-family:'JetBrains Mono', monospace;">
        Arrange the photo correctly to win 💖
      </p>
      <div id="puzzleGameArea"></div>
    `;

    initPuzzle();
  }

  function initPuzzle() {
    const area = document.getElementById("puzzleGameArea");
    area.innerHTML = "";

    let tiles = [];
    for (let i = 0; i < SIZE * SIZE; i++) tiles.push(i);
    tiles.sort(() => Math.random() - 0.5);

    tiles.forEach(i => {
      const tile = document.createElement("div");
      tile.className = "puzzle-tile";
      tile.style.backgroundImage = `url('${PUZZLE_IMG}')`;
      tile.style.backgroundPosition = `${-(i % SIZE) * 100}px ${-Math.floor(i / SIZE) * 100}px`;
      tile.dataset.index = i;
      tile.onclick = () => selectTile(tile);
      area.appendChild(tile);
    });
  }

  function selectTile(tile) {
    if (!firstTile) {
      firstTile = tile;
      tile.style.outline = "3px solid #ff77aa";
    } else {
      const temp = firstTile.style.backgroundPosition;
      firstTile.style.backgroundPosition = tile.style.backgroundPosition;
      tile.style.backgroundPosition = temp;

      firstTile.style.outline = "none";
      firstTile = null;

      checkPuzzleWin();
    }
  }

  function checkPuzzleWin() {
    const tiles = Array.from(document.getElementById("puzzleGameArea").children);
    for (let i = 0; i < tiles.length; i++) {
      const bgPos = tiles[i].style.backgroundPosition.replace("px", "").split(" ");
      const correctX = -(i % SIZE) * 100;
      const correctY = -Math.floor(i / SIZE) * 100;
      if (parseInt(bgPos[0]) !== correctX || parseInt(bgPos[1]) !== correctY) return false;
    }
    setTimeout(() => alert("🎉 Puzzle Solved! 💖"), 200);
  }

  function backToMenu() {
    gameDisplay.style.display = "none";
    backBtn.style.display = "none";
    gamesMenu.style.display = "grid";
    gameDisplay.innerHTML = "";
  }
}

// ========================= LOVE LETTER FEATURE =========================
function showPasswordModal() {
  const modal = document.getElementById("passwordModal");
  if (modal) {
    modal.style.display = "flex";
    const input = document.getElementById("secretCodeInput");
    if (input) {
      input.value = "";
      input.focus();
    }
    const errorMsg = document.getElementById("errorMsg");
    if (errorMsg) errorMsg.style.display = "none";
  }
}

function closePasswordModal() {
  const modal = document.getElementById("passwordModal");
  if (modal) modal.style.display = "none";
}

function checkSecretCode() {
  const codeInput = document.getElementById("secretCodeInput");
  const code = codeInput ? codeInput.value : "";

  if (code === "2326") {
    closePasswordModal();

    // Hide envelope
    const envelope = document.getElementById("envelopeContainer");
    if (envelope) envelope.style.display = "none";

    // Show Secret Heart
    const secretHeart = document.getElementById("secretHeartContainer");
    if (secretHeart) {
      secretHeart.style.display = "flex";
      secretHeart.scrollIntoView({ behavior: 'smooth' });
    }
  } else {
    // Show Error
    const errorMsg = document.getElementById("errorMsg");
    if (errorMsg) {
      errorMsg.style.display = "block";
      errorMsg.innerText = "Incorrect Code ❌ Try Again";
    }

    if (codeInput) {
      codeInput.style.border = "2px solid red";
      setTimeout(() => codeInput.style.border = "2px solid #ffb7c5", 1000);
    }
  }
}

function revealMessage() {
  const innerText = document.getElementById("innerHeartText");
  if (innerText) {
    innerText.style.opacity = "1";
  }
}
