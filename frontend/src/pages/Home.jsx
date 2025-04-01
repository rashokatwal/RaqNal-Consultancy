import Navbar from "../comoponents/Navbar"
import Hero from "../comoponents/Home/Hero"
import Courses from "../comoponents/Home/Courses";
import Colleges from "../comoponents/Home/Colleges";
import Founder from "../comoponents/Home/Founder";
import Agents from "../comoponents/Home/Agents";
import Footer from "../comoponents/Footer";

const Home = () => {
    return (
        <>
            <Navbar />
            <Hero />
            <Courses />
            <Colleges />
            <Founder />
            <Agents />
            <Footer />
        </>
    )
}

export default Home;