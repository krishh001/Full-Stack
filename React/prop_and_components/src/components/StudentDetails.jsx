const StudentDetails = (StudentData) => {
    return (
        <>
        <div>
            <div className="border rounded p">
                <div className="text-2xl">Student</div>
                <p>
                    <span className="font-bold"></span>
                    <span>{StudentData.Name}</span>
                </p>
                <p>
                    <span className="font-bold"></span>
                    <span>{StudentData.Age}</span>
                </p>
            </div>
        </div>
        </>
    );
};
export default StudentDetails;