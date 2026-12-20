const reminders = [
  "You are allowed to have difficult days. They don't make you difficult to love. 💗",
  "You don't have to earn care by being useful. You matter just as you are. 🌷",
  "It's okay to take your time. A small step is still a step. 🦋",
  "Your feelings deserve to be heard, not judged. 🌼",
  "You are more than one mistake, one argument, or one hard moment. ✨"
];
let reminderIndex = 0;
document.getElementById("kindBtn").addEventListener("click", () => {
  document.getElementById("reminder").textContent = reminders[reminderIndex];
  reminderIndex = (reminderIndex + 1) % reminders.length;
});
document.getElementById("yesBtn").addEventListener("click", () => {
  document.getElementById("choice").textContent =
    "That is a brave little step. You could send: “I'm having a hard time. Can you listen for a bit?” 💗";
});
document.getElementById("laterBtn").addEventListener("click", () => {
  document.getElementById("choice").textContent =
    "That's okay. You don't have to be ready right now. Please be gentle with yourself, and reach out when you feel able. 🌷";
});
