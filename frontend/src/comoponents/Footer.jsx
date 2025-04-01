import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { homeAssets } from "../assets/assets";

const Footer = () => {
    return (
        <footer className="bg-(--secondary-color) text-white py-4">
            <div className="my-20 flex items-start gap-30 mx-auto w-fit">
                <div className="">
                    <img src={homeAssets.logo_white} className="w-[200px] mb-6"/>
                    {/* <p className="my-2 text-[0.8em] tracking-wider font-normal mb-6">Developing Solutions For The Future</p> */}
                    <div className="flex gap-5 items-center mt-3 text-[0.9em] font-light"><FontAwesomeIcon icon="fa-solid fa-location-dot" /> 9th Street Sinkor,1000 Monrovia 10 Liberia</div>
                    <div className="flex gap-5 items-center mt-3 text-[0.9em] font-light"><FontAwesomeIcon icon="fa-solid fa-phone" /> +917600300778 +231776530971</div>
                    <div className="flex gap-5 items-center mt-3 text-[0.9em] font-light"><FontAwesomeIcon icon="fa-solid fa-envelope" /> raqnalconsultancy@gmail.com</div>
                </div>
                <div>
                    <h3 className="text-[1.2em] font-semibold">QUICK LINKS</h3>
                    <ul className="flex flex-col gap-5 mt-4 text-[0.9em] tracking-wider font-normal">
                        <li className="hover:opacity-80 cursor-pointer duration-200 w-fit font-light">Home</li>
                        <li className="hover:opacity-80 cursor-pointer duration-200 w-fit font-light">Services</li>
                        <li className="hover:opacity-80 cursor-pointer duration-200 w-fit font-light">Colleges</li>
                        <li className="hover:opacity-80 cursor-pointer duration-200 w-fit font-light">Contact</li>
                    </ul>
                </div>
                <div>

                </div>
            </div>
        </footer>
    );
}

export default Footer;