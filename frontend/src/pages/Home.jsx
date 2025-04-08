import HomeHero from "../comoponents/Home/HomeHero"
import Courses from "../comoponents/Home/Courses";
import Colleges from "../comoponents/Home/Colleges";
import Founder from "../comoponents/Home/Founder";
import Agents from "../comoponents/Home/Agents";
import PageWrapper from "../comoponents/PageWrapper";

const Home = () => {
    return (
        <PageWrapper>
            <HomeHero />
            <Courses />
            <Colleges />
            <Founder />
            <Agents />
        </PageWrapper>
    )
}

export default Home;