import { assets } from "../assets/assets";

const Navbar = () => {
    return (
        <div className="px-[20px] lg:px-[70px] py-5 sticky top-0 w-full z-15">
            <nav className="navbar shadow-sm flex items-center justify-between z-10 p-5 py-3 bg-(--background-color) rounded-lg">
                <img src={assets.logo} alt="Logo" className="w-25"/>
                <ul className="flex h-fit text-(--secondary-color) text-base font-medium">
                    <li className="ml-10 cursor-pointer h-fit hover:text-(--primary-color) duration-200">HOME</li>
                    <li className="ml-10 cursor-pointer h-fit hover:text-(--primary-color) duration-200">SERVICES</li>
                    <li className="ml-10 cursor-pointer h-fit hover:text-(--primary-color) duration-200">COLLEGES</li>
                    <li className="ml-10 cursor-pointer h-fit hover:text-(--primary-color) duration-200">CONTACT</li>
                </ul>
            </nav>
        </div>
    )
}

export default Navbar;