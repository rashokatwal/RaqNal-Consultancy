import CollegesHero from "../comoponents/Colleges/CollegesHero";
import CollegesList from "../comoponents/Colleges/CollegesList";
import PageWrapper from "../comoponents/PageWrapper";
const Colleges = () => {
    return (
        <PageWrapper>
            <CollegesHero />
            <CollegesList />
        </PageWrapper>
    )
}

export default Colleges;