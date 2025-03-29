import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Slider from "react-slick";
import { collegeDetails } from "./collegeDetails";

const Colleges = () => {
    const settings = {
        dots: true,
        infinite: true,
        autoplay: true,
        slidesToShow: 3,
        slidesToScroll: 1,
        cssEase: "ease",
        speed: 2000,
        autoplaySpeed: 4000,
    };
    return (
        <div className="text-center my-25">
            <div className="relative md:max-w-2xl sm:w-full text-center px-[20px] m-auto mt-20">
                <h1 className="text-[1.5em] md:text-[2em] font-bold text-(--secondary-color) my-5">Colleges</h1>
                <p>Our partner colleges provide a diverse and enriching academic environment, fostering innovation and excellence. They offer top-notch facilities and expert faculty to ensure you receive the best education and career opportunities.</p>
            </div>
            <div className="xl:w-[1250px] mx-[20px] xl:mx-auto my-15">
                <Slider {...settings} className="gap-x-10">
                    {
                        collegeDetails.map((college, index) => (
                            <div className="px-[10px]" key={index}>
                                <div className="max-w-[500px] shadow-sm hover:shadow-lg border-1 border-[#9c9c9c3c] rounded-md overflow-hidden duration-200 cursor-pointer">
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
                            </div>
                        ))
                    }
                </Slider>
            </div>
        </div>
    )
}

export default Colleges;