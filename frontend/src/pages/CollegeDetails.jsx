import { useParams } from "react-router-dom";
import PageWrapper from "../comoponents/PageWrapper"
import CollegeDetailsHero from "../comoponents/CollegeDetails/CollegeDetailsHero";

const CollegeDetails = () => {
    const { name } = useParams();
    return (
        <PageWrapper>
            <CollegeDetailsHero />
            <h3>{name}</h3>
        </PageWrapper>
    )
}

export default CollegeDetails;