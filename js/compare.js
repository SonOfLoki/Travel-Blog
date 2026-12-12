// Array containing package names
const packageNames = ["Banff Escape", "Dubai Adventure", "Bali Getaway"];

// Array containing package prices
const prices = [899, 2199, 1999];

// Function to calculate the total cost
function calculateTotal() {

    // Get the selected package
    let selectedPackage = Number(document.getElementById("package").value);

    // Get the number of travellers
    let travellers = Number(document.getElementById("travellers").value);

    // Validate the number of travellers
    if (travellers < 1 || !Number.isInteger(travellers)) {

        document.getElementById("result").innerHTML =
            "Please enter a valid number of travellers.";

        document.getElementById("result").className = "error-result";

    } else {

        // Calculate the total
        let total = prices[selectedPackage] * travellers;

        // Display the result on the HTML page
        document.getElementById("result").innerHTML =
            "Package: " + packageNames[selectedPackage] +
            "<br>Number of Travellers: " + travellers +
            "<br><strong>Total Cost: CAD $" + total.toFixed(2) + "</strong>";

        document.getElementById("result").className = "success-result";
    }
}
