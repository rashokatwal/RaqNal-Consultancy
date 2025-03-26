import { assets } from "../assets/assets";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Hero = () => {
    const settings = {
        dots: true,
        fade: true,
        infinite: true,
        autoplay: true,
        autoplaySpeed: 3000,
        cssEase: "ease",
        pauseOnHover: false,
        pauseOnFocus: false,
        speed: 1500,
        slidesToShow: 1,
        slidesToScroll: 1,
        waitForAnimate: false
    };
    return (
        <div className="w-full h-screen flex flex-col items-center relative justify-center">
            <div class="absolute inset-0 bg-[url('../src/assets/hero_background.jpg')] bg-cover bg-center opacity-70"></div>
            <div className="relative z-10 md:w-2xl sm:w-full  text-center md:mt-120 xs:mt-100">
                <h1 className="text-[3em]/16 font-extrabold text-center text-(--primary-color)">
                    Developing Solutions<br />
                    <span className="text-(--secondary-color)">For The Future</span>
                </h1>
                <p className="mt-5">
                    Our courses are designed to equip you with the skills and knowledge needed to create innovative solutions for tomorrow's challenges. Join us to stay ahead in your field and drive progress in an ever-evolving world.
                </p>
                <button className="mt-10 bg-(--primary-color) text-white px-12 py-4 rounded-lg shadow-md hover:bg-(--primary-color)">
                    Start Learning
                </button>
            </div>
            <div className="z-10 md:w-5xl sm:w-full mt-20">
            <Slider {...settings}>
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
    )
}

export default Hero;