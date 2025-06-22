import { useState } from "react";
import CollegesHero from "../../comoponents/Colleges/CollegesHero";
import CollegesList from "../../comoponents/Colleges/CollegesList";
import PageWrapper from "../../comoponents/PageWrapper";
const Colleges = () => {
    const [ collegeName, setCollegeName ] = useState("");
    const [ collegeLocation, setCollegeLocation ] = useState("");

    const search = (name, location) => {
        setCollegeName(name);
        setCollegeLocation(location);
    }
    return (
        <PageWrapper>
            <CollegesHero search={search} />
            <CollegesList collegeName={collegeName} collegeLocation={collegeLocation} />
        </PageWrapper>
    )
}

export default Colleges;