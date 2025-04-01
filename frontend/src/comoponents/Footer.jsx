import { homeAssets } from "../assets/assets";

const Footer = () => {
    return (
        <footer className="bg-(--secondary-color) text-white py-4">
            <div className="m-20 flex items-start gap-20">
                <div className="flex flex-col items-center">
                    <img src={homeAssets.logo_white} className="w-[200px]"/>
                    <p className="my-2 text-[0.8em] tracking-wider font-normal">Developing Solutions For The Future</p>
                </div>
                <div>
                    <h3 className="text-[1.2em] font-semibold">QUICK LINKS</h3>
                    <ul className="flex flex-col gap-2 mt-4 text-[0.9em] tracking-wider font-normal">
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