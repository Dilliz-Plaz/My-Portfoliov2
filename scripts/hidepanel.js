const hideButton = document.getElementById("hidepanel");
const panel = document.getElementById("panel");
const otherControls = document.getElementById("controls");
const introduction = document.getElementById("introduction");
const hrTabs = document.getElementById("hr-tabs");

function mobilePanel() {
  const tabs = document.querySelectorAll(".tabstext").forEach((tabs) => {
    tabs.classList.toggle("hidden");
  });
  panel.classList.toggle("w-1/4");
  panel.classList.toggle("w-14");
  otherControls.classList.toggle("hidden");
  hideButton.classList.toggle("justify-center");
}
if (window.innerWidth < 768) {
  mobilePanel();
} else {
  hideButton.addEventListener("click", mobilePanel);
}
