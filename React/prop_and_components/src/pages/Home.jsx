import StudentDetails from "../components/StudentDetails"

const Home = () => {

    const RSTCourse = {

        Cname: 'Java fullstack Development',
        Cduration: "200 hrs",
    };

    return (
        <>
        <div>This is Home page.</div>
        <StudentDetails Name="ABCD" Age="24"/>
        <StudentDetails Name="FIGH" Age="23"/>
        <StudentDetails Name="IJKL" Age="22"/>

        <CourseCard Course={RSTCourse}/>
        </>
    );
};
export default Home;