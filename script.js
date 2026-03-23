// BMI result
    const bmiResult=()=>{
     let gender = document.querySelector('input[name="gender"]:checked');

    if (!age.value || !height.value || !weight.value || !gender) {
        alert("Please fill all fields");
        return;
    }
        // Height conversion to metres
        let h = height.value / 100;
        let w = weight.value;
        let result = w /(h)**2;
        if (result < 18.5) {
        document.getElementById("bmi").innerText = result.toFixed(2) + " (Underweight)";
        } else if (result < 24.9) {
        document.getElementById("bmi").innerText = result.toFixed(2) + " (Normal)";    
        } else if (result < 29.9) {
        document.getElementById("bmi").innerText = result.toFixed(2) + " (Overweight)";    
        } else {
        document.getElementById("bmi").innerText = result.toFixed(2) + " (Obese)";    
        }
    }      
// Clear Form
const clearForm=()=>{
    document.getElementById("bmi").innerText = "";
}