import { assets } from "../assets/assets";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Hero = () => {
    const settings = {
        dots: true,
        // fade: true,
        infinite: true,
        autoplay: true,
        autoplaySpeed: 3500,
        cssEase: "ease",
        pauseOnHover: false,
        pauseOnFocus: false,
        speed: 1500,
        slidesToShow: 1,
        slidesToScroll: 1,
        waitForAnimate: false
    };
    return (
        <div className="w-full h-screen">
            <div class="absolute inset-0 bg-[url('../src/assets/image1.png')] bg-cover bg-bottom opacity-50"></div>
            <div className="absolute top-1/4 flex flex-col items-center justify-start w-full z-10">
                <div className="relative md:max-w-2xl sm:w-full text-center px-[20px]">
                    <h1 className="text-[2em]/10 md:text-[3em]/16 font-extrabold text-center text-(--primary-color)">
                        Developing Solutions<br />
                        <span className="text-(--secondary-color)">For The Future</span>
                    </h1>
                    <p className="mt-5 text-[0.9em] md:text-[1.1em]">
                        Our courses are designed to equip you with the skills and knowledge needed to create innovative solutions for tomorrow's challenges. Join us to stay ahead in your field and drive progress in an ever-evolving world.
                    </p>
                    <button className="mt-10 bg-(--primary-color) text-white text-[0.9em] md:text-[1.1em] px-12 py-4 rounded-lg shadow-md hover:bg-(--primary-color) cursor-pointer hover:bg">
                        Get Started
                    </button>
                </div>
                <div className="w-full lg:max-w-6xl px-[20px] lg:px-[70px] mt-20 h-fit">
                    <Slider {...settings} className="border-20 border-(--background-color) rounded-lg">
                        <div>
                            <img src={assets.carousel1} />
                        </div>
                        <div>
                            <img src={assets.carousel2} />
                        </div>
                        <div>
                            <img src={assets.carousel3} />
                        </div>
                        <div>
                            <img src={assets.carousel4} />
                        </div>
                    </Slider>
                </div>
            </div>
        </div>
    )
}

export default Hero;