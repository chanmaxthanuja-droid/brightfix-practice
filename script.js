
function toggleMenu() {
  const navMenu = document.getElementById("navMenu");
  navMenu.classList.toggle("show");
}

function sendMessage(event) {
  event.preventDefault();

  const name = document.getElementById("name").value;

  alert("Thank you, " + name + "! This is a demo contact form.");

  event.target.reset();
}
