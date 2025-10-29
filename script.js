function calculateBmi() {
    const weight = parseFloat(document.getElementById("weight").value);
    const height = parseFloat(document.getElementById("height").value);
    const result = document.getElementById("result");

    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
        alert("Please enter valid weight and height values.");
        return;
    }

    const heightMeter = height / 100;
    const bmi = weight / (heightMeter * heightMeter);
    let status = "";

    if (bmi < 18.5) {
        status = " - Underweight";
    } else if (bmi < 25) {
        status = " - Normal weight";
    } else if (bmi < 30) {
        status = " - Overweight";
    } else {
        status = " - Obese";
    }
    
    result.textContent = "Your BMI is " + bmi.toFixed(2) + status;
}

document.getElementById("calculate").addEventListener("click", calculateBmi);

document.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        calculateBmi();
    }
});