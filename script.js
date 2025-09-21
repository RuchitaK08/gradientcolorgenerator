const btn1 = document.getElementById("mybtn");
const btn2 = document.getElementById("mybtn2");
const generateBtn = document.getElementById("generateBtn");
const copycode = document.querySelector(".copycode");

// Utility: generate a random hex color string
function getRandomHex() {
  const hexChars = "0123456789abcdef";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += hexChars[Math.floor(Math.random() * 16)];
  }
  return color;
}

// Update buttons, background, and code display
function updateGradient(color1, color2) {
  // Update button text and background color
  btn1.textContent = color1;
  btn1.style.backgroundColor = color1;

  btn2.textContent = color2;
  btn2.style.backgroundColor = color2;

  // Apply gradient background
  const gradient = `linear-gradient(to right, ${color1}, ${color2})`;
  document.body.style.backgroundImage = gradient;

  // Update code display
  copycode.textContent = `background-image: ${gradient};`;
}

// On generate button click
generateBtn.addEventListener("click", () => {
  const newColor1 = getRandomHex();
  const newColor2 = getRandomHex();

  updateGradient(newColor1, newColor2);
});

// Initialize on page load with existing button colors
updateGradient(btn1.textContent.trim(), btn2.textContent.trim());

