                                                 //part-1
function manageAdmissionDates() {

    // 1. Create currentDate using new Date()

    let currentDate = new Date();
    console.log("Current Date and Time:", currentDate);

    // 2. Create admissionDate using year, month index and day

    let admissionDate = new Date(2026, 7, 15);
    console.log("Student Admission Date:", admissionDate);

    // 3. Create examDate using a date-time string

    let examDate = new Date("2026-12-20T10:30:00");
    console.log("Exam Date:", examDate);
    console.log("Exam Day:", examDate.getDate());
    console.log("Exam Hour:", examDate.getHours());

    // 4. Create Date object using timestamp 0

    let timestampDate = new Date(0);
    console.log("Timestamp Date:", timestampDate.toISOString());

    // 5. Date.now() returns current timestamp in milliseconds

    let currentTimestamp = Date.now();
    console.log("Current Timestamp:", currentTimestamp);

    // 6. Create a copy of admissionDate

    let copiedDate = new Date(admissionDate);
    console.log("Original Admission Date:", admissionDate);
    console.log("Copied Admission Date:", copiedDate);

    // Modify the copied date by adding 10 days.

    copiedDate.setDate(copiedDate.getDate() + 10);
    console.log("Modified Copied Date:", copiedDate);

    // Original admissionDate remains unchanged.

    console.log("Original Date After Copy Modification:", admissionDate);

    // 7. Getter methods to retrieve date information

    console.log("Year:", admissionDate.getFullYear());
    console.log("Month:", admissionDate.getMonth() + 1);
    console.log("Day of Month:", admissionDate.getDate());
    console.log("Weekday Index:", admissionDate.getDay());
    console.log("Hours:", admissionDate.getHours());
    console.log("Timestamp:", admissionDate.getTime());

    // 8. UTC getter methods

    console.log("UTC Year:", admissionDate.getUTCFullYear());
    console.log("UTC Month:", admissionDate.getUTCMonth() + 1);
    console.log("UTC Hours:", admissionDate.getUTCHours());

    // 9. Format date into readable formats

    console.log("Readable Date:", admissionDate.toDateString());
    console.log("Formatted Admission Date:", admissionDate.toLocaleDateString("en-IN"));

    // 10. Parse a date string using Date.parse()

    let parsedTimestamp = Date.parse("2026-08-15");
    console.log("Parsed Timestamp:", parsedTimestamp);

    // Convert parsed timestamp into a Date object.

    let parsedDate = new Date(parsedTimestamp);
    console.log("Parsed Date:", parsedDate.toDateString());

    // 11. Validate Date objects

    let validDate = new Date("2026-08-15");
    let invalidDate = new Date("invalid-date");
    console.log("Is Valid Date:", !Number.isNaN(validDate.getTime()));
    console.log("Is Invalid Date Valid:", !Number.isNaN(invalidDate.getTime()));
}
