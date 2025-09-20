let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menu.onclick = () => {
  menu.classList.toggle('bx-x');
  navbar.classList.toggle('active');
};

window.onscroll = () => {
  menu.classList.remove('bx-x');
  navbar.classList.remove('active');
};


const contactForm = document.querySelector(".contact__form");
const inputs = contactForm.querySelectorAll("input, textarea");

contactForm.addEventListener("submit", function(e) {
  e.preventDefault(); 


  let valid = true
  inputs.forEach(input => {
    if (input.hasAttribute("required") && input.value.trim() === "") {
      input.style.borderColor = "red";
      valid = false;
    } else {
      input.style.borderColor = "#ccc";
    }
  });

  if (!valid) {
    alert("⚠️ Please fill out all required fields.");
    return;
  }

  
  alert("✅ Thank you! Your message has been sent successfully.");
  
  contactForm.reset();
});
