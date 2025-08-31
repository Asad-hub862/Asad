// BMI Calculator
function calculateBMI() {
  let height = document.getElementById("height").value / 100;
  let weight = document.getElementById("weight").value;
  let result = document.getElementById("result");

  if (height <= 0 || weight <= 0) {
    result.innerText = "Please enter valid height and weight.";
    return;
  }

  let bmi = (weight / (height * height)).toFixed(2);
  let message = "";

  if (bmi < 18.5) message = "Underweight";
  else if (bmi < 24.9) message = "Normal weight";
  else if (bmi < 29.9) message = "Overweight";
  else message = "Obese";

  result.innerText = `Your BMI is ${bmi} – ${message}`;
}

// Appointment Form Validation
function validateForm() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let phone = document.getElementById("phone").value;
  let date = document.getElementById("date").value;

  if (name === "" || email === "" || phone === "" || date === "") {
    alert("Please fill out all required fields.");
    return false;
  }
  alert("Appointment request submitted successfully!");
  return true;
}
