function generatetable() {
    let number = document.getElementById("number").value;
    let display = document.getElementById("display");

    let result = "";

    for (let i = 1; i <= 10; i++) {
        result += number + " × " + i + " = " + (number * i) + "<br>";
    }

    display.innerHTML = result;
}