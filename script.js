// Update the greeting using the name entered by the user.
const greetingForm = document.getElementById("greetingForm");
const nameInput = document.getElementById("nameInput");
const greeting = document.getElementById("greeting");
const feedback = document.getElementById("feedback");

greetingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();

  if (!name) {
    feedback.textContent = "Please enter your name first.";
    nameInput.focus();
    return;
  }

  greeting.textContent = `Hello, ${name}`;
  feedback.textContent = `Nice to meet you, ${name}!`;
});

// Change each box's background to the colour written inside it.
const colorBoxes = document.querySelectorAll(".color-box");

colorBoxes.forEach((box) => {
  box.addEventListener("click", () => {
    const selectedColor = box.dataset.color;
    box.style.backgroundColor = selectedColor;
    box.classList.add("selected");
    feedback.textContent = `You selected ${selectedColor}.`;
  });
});
