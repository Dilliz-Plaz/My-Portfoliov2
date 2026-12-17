const hideButton = document.getElementById("hidepanel");
const panel = document.getElementById("panel");
const otherControls = document.getElementById("controls");

function mobilePanel() {
  const tabs = document.querySelectorAll(".tabstext").forEach((tabs) => {
    tabs.classList.toggle("hidden");
  });
  panel.classList.toggle("w-1/4");
  panel.classList.toggle("w-14");
  otherControls.classList.toggle("hidden");
  hideButton.classList.toggle("justify-center");
  hideButton.classList.toggle("justify-between");
}
if (window.innerWidth < 768) {
  mobilePanel();
} else {
  hideButton.addEventListener("click", mobilePanel);
}
