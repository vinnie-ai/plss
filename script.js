const text = "Hi, Danee!!";
let i = 0;

function typeWriter() {
  if (i < text.length) {
    document.getElementById("typewriter").innerHTML += text.charAt(i);
    i++;
    setTimeout(typeWriter, 120);
  }
}

typeWriter();

function showLove() {
  document.getElementById("message").innerText =
    "SANA MALAMABING NUNG ISA D'YAN 🫣🫣";
}

// floating hearts
setInterval(() => {
  let heart = document.createElement("div");
  heart.innerHTML = "❤️";
  heart.style.position = "absolute";
  heart.style.left = Math.random()*100 + "vw";
  heart.style.top = "100vh";
  heart.style.fontSize = "24px";
  document.body.appendChild(heart);

  let move = setInterval(() => {
    heart.style.top = parseFloat(heart.style.top) - 1 + "vh";
  }, 30);

  setTimeout(() => {
    heart.remove();
    clearInterval(move);
  }, 4000);
}, 300);0);

const heart = document.getElementById("heart");

const heartShape = [
  [0,1,1,0,0,1,1,0],
  [1,1,1,1,1,1,1,1],
  [1,1,1,1,1,1,1,1],
  [0,1,1,1,1,1,1,0],
  [0,0,1,1,1,1,0,0],
  [0,0,0,1,1,0,0,0]
];

const size = 22;
let delay = 0;

heartShape.forEach((row, y) => {
  row.forEach((cell, x) => {
    if (cell) {
      const piece = document.createElement("div");
      piece.className = "heart-piece";
      piece.style.left = `${x * size}px`;
      piece.style.top = `${y * size}px`;
      piece.style.animationDelay = `${delay}s`;
      delay += 0.03;
      heart.appendChild(piece);
    }
  });
});