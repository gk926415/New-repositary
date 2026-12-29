for (let i = 0; i < 80; i++) {
  let drop = document.createElement("i");
  drop.style.left = Math.random() * 100 + "vw";
  drop.style.animationDuration = 0.5 + Math.random() * 0.5 + "s";
  document.body.appendChild(drop);
}
