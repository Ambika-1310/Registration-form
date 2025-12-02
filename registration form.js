document.getElementById("submitbtn").addEventListener("click", () => {
    let value = true;

    let name = document.getElementById("name").value.trim();
    let gender = document.querySelector("input[name='gender']:checked");
    let country = document.getElementById("country").value;
    let about = document.getElementById("about").value.trim();
    let terms = document.getElementById("terms").checked;

    document.getElementById("nameError").innerHTML = "";
    document.getElementById("genderError").innerHTML = "";
    document.getElementById("countryError").innerHTML = "";
    document.getElementById("aboutError").innerHTML = "";
    document.getElementById("checkBoxError").innerHTML = "";

    if (name === "") {
        document.getElementById("nameError").innerHTML = "Name is required";
        value = false;
    }

    if (!gender) {
        document.getElementById("genderError").innerHTML = "Select gender";
        value = false;
    }

    if (country === "") {
        document.getElementById("countryError").innerHTML = "Select a country";
        value = false;
    }

    if (about.length < 10) {
        document.getElementById("aboutError").innerHTML = "Write at least 10 characters";
        value = false;
    }

    if (!terms) {
        document.getElementById("checkBoxError").innerHTML = "You must accept terms";
        value = false;
    }

    if (value) {
        alert("Form submitted successfully!");
    }
});