                                              //part-2
function manageDeadline() {

    // 1. Create a Date object representing assignment deadline
    let deadline = new Date(2026, 11, 20, 14, 30, 45);

    console.log("Original Assignment Deadline:", deadline);

    // 2. Getter methods to display deadline information

    console.log("Year:", deadline.getFullYear());

    // getMonth() starts from 0, so add 1 to display the actual month.
    console.log("Month:", deadline.getMonth() + 1);
    console.log("Day of Month:", deadline.getDate());
    console.log("Weekday Index:", deadline.getDay());
    console.log("Hours:", deadline.getHours());
    console.log("Minutes:", deadline.getMinutes());
    console.log("Seconds:", deadline.getSeconds());

    // 3. setDate() moves deadline forward by 7 days

    deadline.setDate(deadline.getDate() + 7);
    console.log("Deadline After 7 Days:", deadline);

    // 4. setFullYear() changes the year

    deadline.setFullYear(2027);
    console.log("Updated Year:", deadline);

    // 5. setMonth() changes the month

    deadline.setMonth(0);
    console.log("Updated Month:", deadline);

    // 6. setHours() and setMinutes() modify deadline time

    deadline.setHours(10);
    deadline.setMinutes(15);
    console.log("Updated Hours:", deadline.getHours());
    console.log("Updated Minutes:", deadline.getMinutes());

    // 7. Display updated deadline in readable formats

    console.log("Readable Date:", deadline.toDateString());
    console.log("Local Date Format:", deadline.toLocaleDateString("en-IN"));

    // 8. Create another Date object

    let submissionDate = new Date(2027, 0, 1);
    console.log("Original Submission Date:", submissionDate.toDateString());

    // Move date backward by one day using setDate()

    submissionDate.setDate(submissionDate.getDate() - 1);
    console.log("Previous Day:", submissionDate.toDateString());


    // 9. Display date in UTC format using toISOString()

    console.log("UTC Date:", submissionDate.toISOString());
}
