document.addEventListener("mousemove", (e) => {
  const heart = document.createElement("span");
  heart.innerText = "❤️";
  heart.style.left = e.pageX + "px";
  heart.style.top = e.pageY + "px";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 1000);
});
