                                          //part-1
function showDates() {

    // 1. Create Date object using new Date()

    let currentDate = new Date();
    console.log("Current Date and Time:", currentDate);

    // 2. Create birthday Date object using date string

    let birthday = new Date("2005-08-15");
    console.log("Student Birthday:", birthday);


    // 3. Create eventDate using year, month and day arguments

    let eventDate = new Date(2026, 7, 15);
    console.log("Institute Event Date:", eventDate);

    // 4. Create Date object using timestamp 0

    let timestampDate = new Date(0);
    console.log("Timestamp Date:", timestampDate);
    console.log("ISO Format:", timestampDate.toISOString());

    // 5. Use getter methods to extract date information

    console.log("Year:", birthday.getFullYear());
    console.log("Month:", birthday.getMonth());
    console.log("Date:", birthday.getDate());
    console.log("Day:", birthday.getDay());

    // 6. Display readable date using toDateString()

    console.log("Readable Date:", birthday.toDateString());

    // 7. Display date in Indian English format

    console.log("Formatted Date:", birthday.toLocaleDateString("en-IN"));
}
