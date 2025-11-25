function changeBeauty(bg, text, msg) {

  // Change BG + Text
  document.body.style.background = bg;
  document.getElementById("beautyBox").style.color = text;
  document.getElementById("beautyBox").innerText = msg;

  // Reset all buttons
  document.querySelectorAll(".btn").forEach(btn => {
    btn.style.background = "";
    btn.style.color = "";
    btn.style.border = "none";
  });

  // Change clicked button style
  const clicked = event.target;
  clicked.style.background = text;
  clicked.style.color = bg;
  clicked.style.border = "2px solid white";
}

// DARK MODE
document.getElementById("darkToggle").onclick = () => {
  document.body.classList.toggle("dark-mode");
};
