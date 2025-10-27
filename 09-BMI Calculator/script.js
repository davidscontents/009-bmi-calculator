var heightCollection = [];
var weightCollection = [];
var formattedHeight = 0;
var formattedWeight = 0;

function errorHandle() {
    document.querySelector(".result").classList.add("error");
    document.querySelector(".result").innerHTML = "Input is required!";
    setTimeout(function () {
        document.querySelector(".result").classList.remove("error");
        document.querySelector(".result").innerHTML = "";
    }, 1000);
}

function cleanOutput() {
    document.querySelector("#height").value = "";
    document.querySelector("#weight").value = "";
    document.querySelector(".result").innerHTML = "";
}

function reset() {
    formattedHeight = 0;
    formattedWeight = 0;
}

function heightFormatter(input) {
    let height = "";

    for (let i=0; i<input.length; i++) {
        if (i<1) {
            height = input[i];
        } else {
            height = height + input[i];
        }
    }

    return parseInt(height);
}

function weightFormatter(input) {
    let weight = "";

    for (let i=0; i<input.length; i++) {
        if (i<1) {
            weight = input[i];
        } else {
            weight = weight + input[i];
        }
    }
    
    return parseInt(weight);
}

function bmiCalculator(height, weight) {
    heightInMeter = height / 100;
    let bmi = weight / Math.pow(heightInMeter, 2);
    let diagnosis = getDiagnosis(bmi);
    document.querySelector(".result").innerHTML = "BMI: " + bmi.toFixed(2) + "<br />" + "Diagnosis: " + diagnosis;
    reset();
}

function getDiagnosis(bmi) {
    if (bmi < 16) {
        return "Severe Thinness";
    } else if (bmi >= 16 && bmi <= 17) {
        return "Moderate Thinness";
    } else if (bmi >= 17 && bmi <= 18.5) {
        return "Mild Thinness";
    } else if (bmi >= 18.5 && bmi <= 25) {
        return "Normal";
    } else if (bmi >= 25 && bmi <= 30) {
        return "Overweight";
    } else if (bmi >= 30 && bmi <= 35) {
        return "Obese Class I";
    } else if (bmi >= 35 && bmi <= 40) {
        return "Obese Class II";
    } else if (bmi > 40) {
        return "Obese Class III";
    }
}

document.querySelector("#height").addEventListener("keydown", function (e) {
    let heightActive = document.querySelector("#height");
   
    if (document.activeElement == heightActive && e.key === "Backspace") {
        if (heightCollection.length > 0) {
            heightCollection.pop()
        }
    } else {
        heightCollection.push(e.key);
    }
    
    formattedHeight = heightFormatter(heightCollection);
});

document.querySelector("#weight").addEventListener("keydown", function (e) {
    let weightActive = document.querySelector("#weight");

    if (document.activeElement == weightActive && e.key === "Backspace" ) {
        if (weightCollection.length > 0) {
            weightCollection.pop();
        }
    } else {
        weightCollection.push(e.key)
    }

    formattedWeight = weightFormatter(weightCollection);
});

document.querySelector(".submit-btn").addEventListener("click", function () {
    if (document.querySelector("#height").value === "" || document.querySelector("#weight").value === "") {
        errorHandle();
    } else if (formattedHeight === 0 || formattedWeight === 0) {
        cleanOutput();
    } else {
        bmiCalculator(formattedHeight, formattedWeight);
    }
});