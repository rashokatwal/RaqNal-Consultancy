import Navbar from "../comoponents/Navbar"
import Hero from "../comoponents/Home/Hero"
import Courses from "../comoponents/Home/Courses";
import Colleges from "../comoponents/Home/Colleges";
import Founder from "../comoponents/Home/Founder";

const Home = () => {
    return (
        <>
            <Navbar />
            <Hero />
            <Courses />
            <Colleges />
            <Founder />
        </>
    )
}

export default Home;