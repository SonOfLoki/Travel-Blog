
const packageNames = ["Banff Escape", "Dubai Adventure", "Bali Getaway"];

const prices = [899, 2199, 1999];

function calculateTotal() {

    let selectedPackage = Number(
        document.getElementById("package").value
    );

    let travellers = Number(
        document.getElementById("travellers").value
    );

    if (travellers < 1 || !Number.isInteger(travellers)) {

        document.getElementById("result").innerHTML =
            "Please enter a valid number of travellers.";

    } else {

        let total = prices[selectedPackage] * travellers;

        document.getElementById("result").innerHTML =
            "Selected Package: " + packageNames[selectedPackage] +
            "<br>Number of Travellers: " + travellers +
            "<br>Estimated Total: CAD $" + total.toFixed(2);

    }
}

document.getElementById("calculateButton").onclick = calculateTotal;
