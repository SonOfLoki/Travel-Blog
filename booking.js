const form = document.getElementById("inquiry");
const destination = document.getElementById("destination");
const guests = document.getElementById("guests");
const packageSelect = document.getElementById("package");
const estimateGuests = document.getElementById("estimate-guests");
const total = document.getElementById("total");
const start = document.getElementById("start");
const end = document.getElementById("end");
const confirmation = document.getElementById("confirmation");
const today = new Date();
start.min = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")].join("-");

const photo = document.getElementById("destination-photo");
const imageFolder = new URL(".", photo.src);

function updateEstimate() {
    const file = destination.value.toLowerCase().replaceAll(" ", "") + ".jpg";
    photo.src = new URL(file, imageFolder).href;
    photo.alt = "View of " + destination.value;
    const price = Number(packageSelect.selectedOptions[0].dataset.price);
    const count = estimateGuests.valueAsNumber;
    if (!price) {
        total.value = "No package selected";
    } else if (!Number.isSafeInteger(count) || count < 1) {
        total.value = "Enter a positive whole number";
    } else {
        total.value = "CAD $" + (price * count).toLocaleString("en-CA");
    }
}

function matchPackage() {
    const available = Array.from(packageSelect.options).some(option => option.value === destination.value);
    packageSelect.value = available ? destination.value : "";
}

function updateReturnDate() {
    end.min = start.value > start.min ? start.value : start.min;
}

destination.addEventListener("change", () => {
    matchPackage();
    updateEstimate();
});
packageSelect.addEventListener("change", () => {
    if (packageSelect.value) destination.value = packageSelect.value;
    confirmation.textContent = "";
    updateEstimate();
});
for (const field of [guests, estimateGuests]) {
    field.addEventListener("input", () => {
        const otherField = field === guests ? estimateGuests : guests;
        otherField.value = field.value;
        confirmation.textContent = "";
        updateEstimate();
    });
}
start.addEventListener("input", updateReturnDate);
form.addEventListener("input", () => { confirmation.textContent = ""; });
form.addEventListener("submit", event => {
    event.preventDefault();
    const name = document.getElementById("full-name").value.trim();
    const people = guests.valueAsNumber === 1 ? "traveller" : "travellers";
    confirmation.textContent = "Thank you, " + name + "! Your sample inquiry is complete: " +
        destination.value + ", " + start.value + " to " + end.value + ", for " + guests.value +
        " " + people + ". This preview stays on this page.";
});

const requested = new URLSearchParams(location.search).get("destination");
if (Array.from(destination.options).some(option => option.value === requested)) {
    destination.value = requested;
}
matchPackage();
updateReturnDate();
updateEstimate();
