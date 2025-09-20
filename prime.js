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

// ✅ ScrollReveal (no undefined variable)
ScrollReveal().reveal(".mentor__card", {
  interval: 500,
  origin: "bottom",
  distance: "50px",
  duration: 800,
  easing: "ease-in-out",
});

// Typing Text Code
const typed = new Typed('.multiple-text', {
  strings: ['Physical Fitness', 'Weight Gain', 'Strength Training', 'Fat Lose', 'Weight Lifting', 'Running'],
  typeSpeed: 60,
  backSpeed: 60,
  backDelay: 1000,
  loop: true,
});

  const contactForm = document.querySelector(".contact__form");
const inputs = contactForm.querySelectorAll("input, textarea");

contactForm.addEventListener("submit", function(e) {
  e.preventDefault(); 


  let valid = true;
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