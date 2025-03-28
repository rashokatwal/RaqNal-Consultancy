import Navbar from "../comoponents/Navbar"
import Hero from "../comoponents/Home/Hero"
import Courses from "../comoponents/Home/Courses";
import Colleges from "../comoponents/Home/Colleges";

const Home = () => {
    return (
        <>
            <Navbar />
            <Hero />
            <Courses />
            <Colleges />
        </>
    )
}

export default Home;