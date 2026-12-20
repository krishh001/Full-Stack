import StudentDetails from "../components/StudentDetails"
import CourseCard from "../components/CourseCard";

const Home = () => {

    const RSTCourse = {
        Cname: 'Java fullstack Development',
        Cduration: " 200 hrs Total 2 Hours daily",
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