import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { homeAssets } from "../../assets/assets";

const Founder = () => {
    return (
        <div className="text-center my-25">
            <div className="relative w-full text-center m-auto mt-20">
                <h1 className="text-[1em] md:text-[1.2em] font-medium text-(--secondary-color)">FOUNDER</h1>
                <h2 className="text-[1.5em]/10 md:text-[2em] font-medium text-(--secondary-color) my-3">
                    Meet the Visionary Behind Our Success
                </h2>
                <div className="lg:flex items-center w-fit m-auto mt-15 gap-x-15">
                    <img src={homeAssets.founder} className="w-full px-[10px] md:w-[600px] lg:w-[500px] rounded-md" />
                    <div className="lg:text-left">
                        <h2 className="text-[2em]/10 md:text-[2.5em] font-bold text-(--secondary-color) my-10 mb-3">
                            Varney S. Butler
                        </h2>
                        <p>President & Chief Executive Officer</p>
                        <div className="w-fit mx-auto lg:mx-0 flex items-center gap-x-2 mt-5">
                            <span className="flex items-center justify-center text-(--primary-color) text-[1em] text-center h-8 w-8 border-1 rounded-full cursor-pointer hover:bg-(--primary-color) hover:text-white duration-200">
                                <FontAwesomeIcon icon="fa-brands fa-facebook-f" />
                            </span>
                            <span className="flex items-center justify-center text-(--primary-color) text-[1em] text-center h-8 w-8 border-1 rounded-full cursor-pointer hover:bg-(--primary-color) hover:text-white duration-200">
                                <FontAwesomeIcon icon="fa-brands fa-instagram" />
                            </span>
                            <span className="flex items-center justify-center text-(--primary-color) text-[1em] text-center h-8 w-8 border-1 rounded-full cursor-pointer hover:bg-(--primary-color) hover:text-white duration-200">
                                <FontAwesomeIcon icon="fa-brands fa-linkedin-in" />
                            </span>
                            <span className="flex items-center justify-center text-(--primary-color) text-[1em] text-center h-8 w-8 border-1 rounded-full cursor-pointer hover:bg-(--primary-color) hover:text-white duration-200">
                                <FontAwesomeIcon icon="fa-brands fa-twitter" />
                            </span>
                        </div>
                        <div className="flex items-center justify-center gap-x-5">
                            <button className="mt-8 bg-(--primary-color) text-white text-[0.9em] md:text-[1.1em] px-8 py-4 rounded-lg shadow-md cursor-pointer hover:opacity-80 duration-200">
                                Make A Call
                            </button>
                            <button className="mt-8 bg-(--secondary-color) text-white text-[0.9em] md:text-[1.1em] px-8 py-4 rounded-lg shadow-md   cursor-pointer hover:opacity-80 duration-200">
                                Get Appointment
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Founder;