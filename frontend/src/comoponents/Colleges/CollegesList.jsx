import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { collegeDetails } from "../Home/collegeDetails";
import { useAnimation } from "../../contexts/AnimationContext";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const CollegesList = ({collegeName, collegeLocation}) => {
    const { Animated } = useAnimation();
    const [ filteredColleges, setFilteredColleges ] = useState([]);

    useEffect(() => {

    })

    useEffect(() => {
        console.log(collegeLocation);
        collegeName != "" || collegeLocation != "" ? setFilteredColleges(
            collegeDetails.filter(college =>
              (collegeName ? college.name.toLowerCase().includes(collegeName.toLowerCase()) : true) &&
              (collegeLocation ? college.location.toLowerCase() === collegeLocation.toLowerCase() : true)
            )
          ) : setFilteredColleges(collegeDetails);
    }, [collegeName, collegeLocation])
    return (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 lg:mx-[100px]">
            {
                filteredColleges.map((college, index) => (
                    <Animated type="slide-from-bottom" delay={0.2} className="px-[10px] py-[20px]" key={index}>
                        <Link to={college.link}>
                            <div className="max-w-[500px] mx-auto shadow-sm hover:shadow-lg border-1 border-[#9c9c9c3c] rounded-md overflow-hidden duration-200 cursor-pointer">
                                <div className="h-[230px]">
                                    <img src={college.coverImage} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex items-center justify-start gap-5 px-6 py-5">
                                    <img src={college.logo} className="h-[60px] w-[60px]"/>
                                    <div className="text-left">
                                        <h3 className="text-(--secondary-color) font-bold mb-3">
                                            {college.name}
                                        </h3>
                                        <p className="text-[0.9em]"><FontAwesomeIcon icon="fa-solid fa-location-dot" className="text-(--primary-color)"/> {college.location}</p>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </Animated>
                ))
            }
        </div>
    )
}

export default CollegesList;