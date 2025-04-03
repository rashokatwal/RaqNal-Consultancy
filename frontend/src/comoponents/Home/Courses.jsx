import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { courseDetails } from "./courseDetails";
import { useAnimation } from "../../contexts/AnimationContext";

const Courses = () => {
    const { Animated } = useAnimation()
    return (
        <div className="text-center my-25">
            <Animated type="slide-from-bottom" delay={0.2} className="relative md:max-w-2xl sm:w-full text-center px-[20px] m-auto mt-20 sm:mt-40">
                <h1 className="text-[1em] md:text-[1.2em] font-medium text-(--secondary-color)">COURSES</h1>
                <h2 className="text-[1.5em]/10 md:text-[2em] font-medium text-(--secondary-color) my-3">
                    Discover Courses Designed to Elevate Your Career and Knowledge
                </h2>
                <p>Enhance your skills with our expert-led courses. Learn from industry leaders and earn certification to advance your career.</p>
            </Animated>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:w-[1200px] mx-[20px] xl:mx-auto my-15 gap-x-5 gap-y-5 sm:gap-y-10">
                {courseDetails.map((course, index) => (
                    <Animated key={index} type="slide-from-bottom" delay={index * 0.1} className="text-center shadow-sm rounded-lg bg-(--accent-color) hover:bg-(--background-color) border-1 border-[#9c9c9c3c] p-10 cursor-pointer duration-200">
                        <FontAwesomeIcon icon={course.icon} size="3x" className="text-(--primary-color)" />
                        <h3 className="text-(--secondary-color) font-bold my-5">
                            {course.title}
                        </h3>
                        <p className="text-[0.9em]">
                            {course.description}
                        </p>
                    </Animated>
                ))}
            </div>
        </div>
    )
}

export default Courses;