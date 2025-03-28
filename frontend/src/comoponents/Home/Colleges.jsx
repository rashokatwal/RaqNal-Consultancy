import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { collegeAssets } from "../../assets/assets";

const Colleges = () => {
    return (
        <div className="text-center my-25">
            <div className="relative md:max-w-2xl sm:w-full text-center px-[20px] m-auto mt-20">
                <h1 className="text-[1.5em] md:text-[2em] font-bold text-(--secondary-color) my-5">Colleges</h1>
                <p>Our partner colleges provide a diverse and enriching academic environment, fostering innovation and excellence. They offer top-notch facilities and expert faculty to ensure you receive the best education and career opportunities.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:w-[1200px] mx-[20px] xl:mx-auto mb-15 gap-5">
                {/* {courseDetails.map((course, index) => (
                    <div key={index} className="text-center shadow-sm bg-[#F8F8F9] hover:bg-(--accent-color) border-1 border-[#9c9c9c3c] p-10 sm:mt-8 cursor-pointer duration-200">
                        <FontAwesomeIcon icon={course.icon} size="3x" className="text-(--primary-color)" />
                        <h3 className="text-(--secondary-color) font-bold my-5">
                            {course.title}
                        </h3>
                        <p className="text-[0.9em]">
                            {course.description}
                        </p>
                    </div>
                ))} */}
                <div className="max-w-[500px] mx-auto shadow-sm hover:shadow-lg border-1 border-[#9c9c9c3c] sm:mt-8 rounded-md overflow-hidden duration-200 cursor-pointer">
                    <div className="h-[230px]">
                        <img src={collegeAssets.kiit_cover} alt="KIIT Cover" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex items-center justify-start gap-2 px-6 py-5">
                        <img src={collegeAssets.kiit_logo} alt="KIIT Logo" className="h-[70px] w-[70px]"/>
                        <div className="text-left">
                            <h3 className="text-(--secondary-color) font-bold mb-3">
                                Kalinga Institute of Industrial Technology
                            </h3>
                            <p className="text-[0.9em]"><FontAwesomeIcon icon="fa-solid fa-location-dot" className="text-(--primary-color)"/> Bhubaneshwar, Odisha, India</p>
                        </div>
                    </div>
                </div>
                <div className="max-w-[500px] shadow-sm hover:shadow-lg border-1 border-[#9c9c9c3c] sm:mt-8 rounded-md overflow-hidden duration-200 cursor-pointer">
                    <div className="h-[230px]">
                        <img src={collegeAssets.marwadi_cover} alt="KIIT Cover" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex items-center justify-start gap-2 px-6 py-5">
                        <img src={collegeAssets.marwadi_logo} alt="KIIT Logo" className="h-[70px] w-[70px]"/>
                        <div className="text-left">
                            <h3 className="text-(--secondary-color) font-bold mb-3">
                                Marwadi University
                            </h3>
                            <p className="text-[0.9em]"><FontAwesomeIcon icon="fa-solid fa-location-dot" className="text-(--primary-color)"/> Rajkot, Gujarat, India</p>
                        </div>
                    </div>
                </div>
                <div className="max-w-[500px] shadow-sm hover:shadow-lg border-1 border-[#9c9c9c3c] sm:mt-8 rounded-md overflow-hidden duration-200 cursor-pointer">
                    <div className="h-[230px]">
                        <img src={collegeAssets.rku_cover} alt="KIIT Cover" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex items-center justify-start gap-2 px-6 py-5">
                        <img src={collegeAssets.rku_logo} alt="KIIT Logo" className="h-[70px] w-[70px]"/>
                        <div className="text-left">
                            <h3 className="text-(--secondary-color) font-bold mb-3">
                                RK University
                            </h3>
                            <p className="text-[0.9em]"><FontAwesomeIcon icon="fa-solid fa-location-dot" className="text-(--primary-color)"/> Rajkot, Gujarat, India</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Colleges;