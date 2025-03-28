import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { courseDetails } from "./courseDetails";

const Courses = () => {
    return (
        <div className="text-center my-25">
            <div className="relative md:max-w-2xl sm:w-full text-center px-[20px] m-auto mt-20">
                <h1 className="text-[1.5em] md:text-[2em] font-bold text-(--secondary-color) my-5">Courses</h1>
                <p>Enhance your skills with our expert-led courses. Learn from industry leaders and earn certification to advance your career.</p>
            </div>
            <div className="grid grid-cols-4 mx-[40px] lg:mx-[120px] my-10 gap-10">
                {courseDetails.map((course, index) => (
                    <div key={index} className="text-center shadow-md bg-[#F8F8F9] hover:bg-(--accent-color) border-1 border-[#9c9c9c3c] p-10 cursor-pointer duration-200">
                        <FontAwesomeIcon icon={course.icon} size="4x" className="text-(--primary-color)" />
                        <h3 className="text-(--secondary-color) font-bold my-5">
                            {course.title}
                        </h3>
                        <p className="text-[0.9em]">
                            {course.description}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Courses;