import HomeHero from "../../comoponents/Home/HomeHero"
import Courses from "../../comoponents/Home/Courses";
import Colleges from "../../comoponents/Home/Colleges";
import Founder from "../../comoponents/Home/Founder";
import Agents from "../../comoponents/Home/Agents";
import PageWrapper from "../../comoponents/PageWrapper";
import Contact from "../../comoponents/Home/Contact";
import Hospitals from "../../comoponents/Home/Hospitals";

const Home = () => {
    return (
        <PageWrapper>
            <HomeHero />
            <Courses />
            <Colleges />
            <Hospitals />
            <Founder />
            <Agents />
            <Contact />
        </PageWrapper>
    )
}

export default Home;