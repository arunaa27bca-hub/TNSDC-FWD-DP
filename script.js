// Smooth scroll to section
function scrollToSection(sectionId) {
  document.getElementById(sectionId).scrollIntoView({ behavior: "smooth" });
}

// Contact form validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();
  let status = document.getElementById("formStatus");

  if (name === "" || email === "" || message === "") {
    status.style.color = "red";
    status.textContent = "Please fill in all fields.";
    return;
  }

  status.style.color = "green";
  status.textContent = "Thank you, " + name + "! Your message has been sent.";
  
  // Clear form
  document.getElementById("contactForm").reset();
});
