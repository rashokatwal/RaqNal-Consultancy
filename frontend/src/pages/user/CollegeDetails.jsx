import { useParams } from "react-router-dom";
import PageWrapper from "../../comoponents/PageWrapper";
import CollegeDetailsHero from "../../comoponents/CollegeDetails/CollegeDetailsHero";
import CollegeDetailBody from "../../comoponents/CollegeDetails/CollegeDetailsBody";

const CollegeDetails = () => {
    const { name } = useParams();
    return (
        <PageWrapper>
            <CollegeDetailsHero name={name} />
            <CollegeDetailBody name={name} />
        </PageWrapper>
    )
}

export default CollegeDetails;