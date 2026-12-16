const dropDown = document.getElementById("bestwebsites");
function linkopener() {
  if (dropDown.value !== "") {
    window.open(dropDown.value, "_blank");
    dropDown.value = "";
  }
}
dropDown.addEventListener("change", linkopener);
