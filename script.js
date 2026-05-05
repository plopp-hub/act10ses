function calculate() {
    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);

    if (isNaN(num1) || isNaN(num2)) {
        document.getElementById("sum").innerHTML = "Please enter valid numbers.";
        return;
    }

    const sum = (num1 + num2).toFixed(2);
    const difference = (num1 - num2).toFixed(2);
    const product = (num1 * num2).toFixed(2);
    const quotient = num2 !== 0 ? (num1 / num2).toFixed(2) : "Undefined";
    const remainder = num2 !== 0 ? (num1 % num2).toFixed(2) : "Undefined";

    document.getElementById("sum").innerHTML = 
        "The sum is: " + sum + "<br>" +
        "The difference is: " + difference + "<br>" +
        "The product is: " + product + "<br>" +
        "The quotient is: " + quotient + "<br>" +
        "The remainder is: " + remainder;
}

function clearFields() {
    document.getElementById("sum").innerHTML = " ";
}