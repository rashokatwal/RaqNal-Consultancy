import PageWrapper from "../../comoponents/PageWrapper";
import ServicesHero from "../../comoponents/Services/ServicesHero";
import About from "../../comoponents/Services/About";
import OurServices from "../../comoponents/Services/OurServices";
const Services = () => {
    return (
        <PageWrapper>
            <ServicesHero />
            <About />
            <OurServices />
        </PageWrapper>
    )
}

export default Services;