                                                //part-2
function manageDeadline() {

    // 1. Create a fixed assignment deadline
    let dueDate = new Date(2026, 11, 25, 14, 30, 15);
    console.log("Original Deadline:", dueDate);

    // 2. Move deadline forward by 7 days using setDate()

    dueDate.setDate(dueDate.getDate() + 7);
    console.log("Deadline After 7 Days:", dueDate);

    // 3. Modify month and year using setter methods

    dueDate.setMonth(0);
    dueDate.setFullYear(2027);
    console.log("Updated Month and Year:", dueDate);

    // 4. Update deadline time using setter methods

    dueDate.setHours(10);
    dueDate.setMinutes(45);
    dueDate.setSeconds(30);
    console.log("Updated Deadline Time:", dueDate);

    // 5. Create another Date object and move it backward by 7 days

    let submissionDate = new Date(2027, 0, 10);
    console.log("Original Submission Date:", submissionDate);
    submissionDate.setDate(submissionDate.getDate() - 7);
    console.log("Submission Date Before 7 Days:", submissionDate);

    // 6. Display updated dates in different formats

    console.log("Date String:", dueDate.toDateString());
    console.log("ISO Date:", dueDate.toISOString());
    console.log("Indian Date Format:",dueDate.toLocaleDateString("en-IN"));

    // Display submission date in different formats

    console.log("Submission Date String:", submissionDate.toDateString());
    console.log("Submission ISO Date:", submissionDate.toISOString());
    console.log("Submission Indian Date:",submissionDate.toLocaleDateString("en-IN"));

    // 7. Convert a standardized date string into timestamp

    let dateString = "2026-12-25";
    let timestamp = Date.parse(dateString);
    console.log("Date String:", dateString);
    console.log("Parsed Timestamp:", timestamp);

    // 8. Create one valid and one invalid Date object

    let validDate = new Date("2026-12-25");
    let invalidDate = new Date("invalid-date");
    console.log("Valid Date:", validDate);
    console.log("Invalid Date:", invalidDate);

    // 9. Check Date validity using Number.isNaN()

    console.log("Valid Date Check:", !Number.isNaN(validDate.getTime()));
    console.log("Invalid Date Check:", !Number.isNaN(invalidDate.getTime()));

    // 10. Create a function to check whether a Date is valid

    function isValidDate(date) {
        return date instanceof Date &&
               !Number.isNaN(date.getTime());
    }

    console.log("Is Valid Date:", isValidDate(validDate));
    console.log("Is Invalid Date:", isValidDate(invalidDate));
}
