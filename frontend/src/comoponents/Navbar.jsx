import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState, useRef } from "react";
import { homeAssets } from "../assets/assets";
import { useNavigation } from "../contexts/NavigationContext";

const Navbar = () => {
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isSideBarOpen, setIsSideBarOpen] = useState(false);
    // const [navbarWidth, setNavbarWidth] = useState("w-1/4");
    const { navigate } = useNavigation();
    const sidebarRef = useRef();

    // useEffect(() => {
    //     setNavbarWidth("w-full");
    // }, [])

    useEffect(() => {
        const handleClickOutside = (event) => {
          if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
            setIsSideBarOpen(false);
          }
        };
      
        if (isSideBarOpen) {
          document.addEventListener("mousedown", handleClickOutside);
        }
      
        return () => {
          document.removeEventListener("mousedown", handleClickOutside);
        };
      }, [isSideBarOpen]);

    return (
            <div ref={sidebarRef} className="px-[20px] xl:px-[70px] py-5 sticky top-0 w-full z-15">
                <nav className={`w-full m-auto shadow-md flex items-center justify-between z-10 p-5 py-3 bg-(--background-color) rounded-lg overflow-hidden transition-all duration-600 ease-in-out`}>
                    {/* <div className="flex items-center"> */}
                        <img src={homeAssets.logo} alt="Logo" className="w-25"/>
                        <div className="flex items-center justify-end w-full gap-5">
                            <ul className={`hidden md:flex h-fit text-(--secondary-color) text-base font-medium ${isSearchOpen ? "flex-grow delay-0" : "w-fit delay-300"} transition-all linear duration-500`}>
                                <li className="ml-10 cursor-pointer h-fit hover:text-(--primary-color) duration-200" onClick={() => navigate("/")}>HOME</li>
                                <li className="ml-10 cursor-pointer h-fit hover:text-(--primary-color) duration-200" onClick={() => navigate("/services")}>SERVICES</li>
                                <li className="ml-10 cursor-pointer h-fit hover:text-(--primary-color) duration-200" onClick={() => navigate("/colleges")}>COLLEGES</li>
                                <li className="ml-10 cursor-pointer h-fit hover:text-(--primary-color) duration-200" onClick={() => navigate("/contact")}>CONTACT</li>
                            </ul>
                            <div className={`flex items-center justify-center gap-3 max-w-[500px] ${isSearchOpen ? "w-full ml-10 delay-100 ease-in duration-500" : "w-0 delay-0 ease-out duration-1000"} overflow-hidden `}>
                                <input type="text" placeholder="Search for Colleges" className="px-3 py-2 border-b-2 border-(--primary-color) focus:outline-none focus:border-(--primary-color) w-full"/>
                                {/* <input type="text" placeholder="Location" className="px-3 py-2 border-b-2 border-(--primary-color) focus:outline-none focus:border-(--primary-color) w-full" /> */}
                                {/* <button className="bg-(--secondary-color) text-white px-5 py-2.5 rounded-lg cursor-pointer hover:opacity-80 duration-200">Search</button> */}
                            </div>
                            <FontAwesomeIcon icon="fa-solid fa-magnifying-glass" className="cursor-pointer text-(--secondary-color) hover:text-(--primary-color) duration-200" onClick={() => setIsSearchOpen(!isSearchOpen)}/>
                            <div className="block md:hidden"><FontAwesomeIcon icon="fa-solid fa-bars" className="cursor-pointer text-(--secondary-color) text-[1.2em] hover:text-(--primary-color) duration-200" onClick={() => setIsSideBarOpen(!isSideBarOpen)}/></div>
                        </div>
                </nav>
                <div className={`block md:hidden bg-(--background-color) fixed top-0 right-0 w-[100vw] ${isSideBarOpen ? 'h-75' : 'h-0'} z-[-10] duration-300 overflow-hidden`}>
                    <ul className={`text-(--secondary-color) text-base font-medium mt-28`}>
                        <li className="ml-10 cursor-pointer h-fit hover:text-(--primary-color) duration-200 mb-5" onClick={() => {navigate("/");setIsSideBarOpen(false) }}>HOME</li>
                        <li className="ml-10 cursor-pointer h-fit hover:text-(--primary-color) duration-200 mb-5" onClick={() => {navigate("/services");setIsSideBarOpen(false) }}>SERVICES</li>
                        <li className="ml-10 cursor-pointer h-fit hover:text-(--primary-color) duration-200 mb-5" onClick={() => {navigate("/colleges");setIsSideBarOpen(false) }}>COLLEGES</li>
                        <li className="ml-10 cursor-pointer h-fit hover:text-(--primary-color) duration-200 mb-5" onClick={() => {navigate("/contact");setIsSideBarOpen(false) }}>CONTACT</li>
                    </ul>
                </div>
            </div>
    )
}

export default Navbar;