import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Slider from "react-slick";
import { collegeDetails } from "./collegeDetails";
import { useAnimation } from "../../contexts/AnimationContext";
import { useNavigation } from "../../contexts/NavigationContext";
import { Link } from "react-router-dom";
import { hospitalDetails } from "./hospitalDetails";

const PrevArrow = (props) => {
    const { onClick } = props;
    return (
        <div className="absolute top-1/2 transform-[translateY(-50%)] left-[-20px] z-1 h-[50px] w-[50px] ml-[10px] bg-(--primary-color) text-white rounded-full flex items-center justify-center cursor-pointer" onClick={onClick}>
            <FontAwesomeIcon icon="fa-solid fa-chevron-left" />
        </div>
    )
}

const NextArrow = (props) => {
    const { onClick } = props;
    return (
        <div className="absolute top-1/2 transform-[translateY(-50%)] right-[-20px] z-1 h-[50px] w-[50px] mr-[10px] bg-(--primary-color) text-white rounded-full flex items-center justify-center cursor-pointer" onClick={onClick}>
            <FontAwesomeIcon icon="fa-solid fa-chevron-right" />
        </div>
    )
}

const Hospitals = () => {
    const { Animated } = useAnimation();
    const { navigate } = useNavigation();
    const settings = {
        dots: true,
        infinite: true,
        autoplay: true,
        slidesToShow: 3,
        slidesToScroll: 1,
        cssEase: "ease",
        speed: 2000,
        autoplaySpeed: 3000,
        nextArrow: <NextArrow />,
        prevArrow: <PrevArrow />,
        responsive: [
            {
              breakpoint: 1150,
              settings: {
                slidesToShow: 2
              }
            },
            {
              breakpoint: 750,
              settings: {
                slidesToShow: 1,
                slidesToScroll: 1
              }
            }
          ]
    };
    const slideItems = hospitalDetails.slice(0, 8);
    return (
        <div className="text-center my-25">
            <Animated type="slide-from-left" className="relative md:max-w-2xl sm:w-full text-center px-[20px] m-auto mt-20 lg:mt-40">
                <h1 className="text-[1em] md:text-[1.2em] font-medium text-(--secondary-color)">HOSPITALS</h1>
                <h2 className="text-[1.5em]/10 md:text-[2em] font-medium text-(--secondary-color) my-3">
                    Discover Leading Hospitals Committed to Compassionate Care
                </h2>
                <p>Our partner hospitals offer a comprehensive and patient-focused healthcare environment, ensuring compassion, innovation, and excellence. With advanced facilities and expert medical professionals, they provide the highest quality care for your health and well-being.</p>
            </Animated>
            <Animated type="fade-in" duration={1} className="xl:w-[1250px] mx-[20px] xl:mx-auto my-15">
                <Slider {...settings} >
                    {
                        slideItems.map((college, index) => (
                            <Link to={college.link}>
                                <div className="px-[10px] py-[20px]" key={index}>
                                    <div className="max-w-[500px] mx-auto shadow-sm hover:shadow-lg border-1 border-[#9c9c9c3c] overflow-hidden duration-200 cursor-pointer">
                                        <div className="h-[230px]">
                                            <img src={college.coverImage} className="object-cover w-full h-full" />
                                        </div>
                                        <div className="flex items-center justify-start gap-5 px-6 py-5">
                                            <div className="text-left">
                                                <h3 className="text-(--secondary-color) font-bold mb-3">
                                                    {college.name}
                                                </h3>
                                                <p className="text-[0.9em]"><FontAwesomeIcon icon="fa-solid fa-location-dot" className="text-(--primary-color)"/> {college.location}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))
                    }
                </Slider>
            </Animated>
            <Animated type="slide-from-bottom">
                <Link to={"https://www.prymacaretourismo.com/hospital"} className="bg-(--primary-color) text-white text-[0.9em] md:text-[1.1em] px-12 py-4 rounded-lg shadow-md hover:bg-(--primary-color) cursor-pointer hover:opacity-80 duration-200" >
                    Explore More Hospitals
                </Link>
            </Animated>
        </div>
    )
}

export default Hospitals;