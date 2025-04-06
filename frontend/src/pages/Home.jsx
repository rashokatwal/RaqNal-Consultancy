import HomeHero from "../comoponents/Home/HomeHero"
import Courses from "../comoponents/Home/Courses";
import Colleges from "../comoponents/Home/Colleges";
import Founder from "../comoponents/Home/Founder";
import Agents from "../comoponents/Home/Agents";

const Home = () => {
    return (
        <>
            <HomeHero />
            <Courses />
            <Colleges />
            <Founder />
            <Agents />
        </>
    )
}

export default Home;