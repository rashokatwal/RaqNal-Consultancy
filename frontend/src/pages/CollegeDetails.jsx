import { useParams } from "react-router-dom";
import PageWrapper from "../comoponents/PageWrapper"
import CollegeDetailsHero from "../comoponents/CollegeDetails/CollegeDetailsHero";

const CollegeDetails = () => {
    const { name } = useParams();
    return (
        <PageWrapper>
            <CollegeDetailsHero name={name} />
        </PageWrapper>
    )
}

export default CollegeDetails;