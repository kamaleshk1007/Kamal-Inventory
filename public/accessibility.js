document.addEventListener("DOMContentLoaded", () => {
  const accessBtn = document.getElementById("accessBtn");
  const accessMenu = document.getElementById("accessMenu");

  if (!accessBtn || !accessMenu) {
    console.error("⚠ Accessibility elements not found!");
    return;
  }

  // Toggle menu on button click
  accessBtn.addEventListener("click", () => {
    if (accessMenu.style.display === "flex") {
      accessMenu.style.display = "none";
    } else {
      accessMenu.style.display = "flex";
    }
  });

  // Example features
  window.openCalculator = () => alert("🧮 Calculator feature here!");
  window.openAlarm = () => alert("⏰ Alarm feature here!");
  window.openStopwatch = () => alert("⏱ Stopwatch feature here!");
  window.openTimer = () => alert("⏲ Timer feature here!");
  window.openCalendar = () => alert("📅 Calendar feature here!");
  window.openGame = () => alert("🎮 Game feature here!");
});
