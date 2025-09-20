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


document.getElementById("bmi-form").addEventListener("submit", function(e) {
    e.preventDefault();

    // get values
    const weight = parseFloat(document.getElementById("weight").value);
    const height = parseFloat(document.getElementById("height").value) / 100; // cm → meters
    const age = parseInt(document.getElementById("age").value);
    const gender = document.getElementById("gender").value;

    // validate
    if (!weight || !height || !age || !gender) {
      document.getElementById("bmi-result").innerText = "⚠ Please fill all fields correctly!";
      return;
    }

    // calculate BMI
    const bmi = (weight / (height * height)).toFixed(1);

    // category
    let category = "";
    if (bmi < 18.5) category = "Underweight";
    else if (bmi < 24.9) category = "Normal weight";
    else if (bmi < 29.9) category = "Overweight";
    else category = "Obese";

    // show result
    document.getElementById("bmi-result").innerText =
      `Your BMI is ${bmi} (${category})`;
  });