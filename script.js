 console.log("javascript is connected");
 let BirthYearInput = document.getElementById("number");
 let result = document.getElementById("result");
let button = document.getElementById("text");

button.addEventListener("click", function() {
    let BirthYear = BirthYearInput.value;
    if (BirthYear === "") {
        result.textContent =" Please enter your birth year"
        return;
    }
    let age = 2026 - BirthYear
    result.textContent = "Your Age" + age;
})