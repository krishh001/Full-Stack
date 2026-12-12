
                                              //part-2
function generateActivity() {

    // 1. Random integer between 5 and 15 (both inclusive)

    let min = 5;
    let max = 15;

    let inclusiveRandom = Math.floor(Math.random() * (max - min + 1)) + min;

    // 2. Random integer between 5 (inclusive) and 15 (exclusive)

    let exclusiveRandom = Math.floor(Math.random() * (max - min)) + min;


    // 3. Random decimal between 10 (inclusive) and 20 (exclusive)

    let decimalRandom = Math.random() * (20 - 10) + 10;

    // Display all generated values on the webpage

    document.getElementById("inclusive").textContent = inclusiveRandom;

    document.getElementById("exclusive").textContent = exclusiveRandom;

    document.getElementById("decimal").textContent = decimalRandom;
}
