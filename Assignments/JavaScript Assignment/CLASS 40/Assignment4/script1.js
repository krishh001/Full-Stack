                                                 //part-1
function generateNumbers() {

    // 1. Random decimal between 0 (inclusive) and 1 (exclusive)
    let randomDecimal = Math.random();

    // 2. Random decimal between 0 (inclusive) and 100 (exclusive)
    let randomDecimal100 = Math.random() * 100;

    // 3. Random integer between 0 and 9 (both inclusive)
    let randomInteger = Math.floor(Math.random() * 10);

    // 4. Random integer between 1 and 10 (both inclusive)
    let randomInteger10 = Math.floor(Math.random() * 10) + 1;

    // Display generated values on webpage
    document.getElementById("decimal").textContent = randomDecimal;

    document.getElementById("decimal100").textContent = randomDecimal100;

    document.getElementById("integer").textContent = randomInteger;

    document.getElementById("integer10").textContent = randomInteger10;
}
