import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useAnimation } from "../../contexts/AnimationContext";

const Contact = () => {
    const { Animated } = useAnimation();
    return (
        <div className="text-center my-25 bg-[url('../src/assets/Contact/contact_hero_1.png')] bg-cover bg-center py-10 mt-40">
            <Animated type="slide-from-bottom" className="relative w-full text-center m-auto">
                <h1 className="text-[1em] md:text-[1.2em] font-medium text-(--secondary-color)">CONTACT US</h1>
                <h2 className="text-[1.5em]/10 md:text-[2em] font-medium text-(--secondary-color) my-3">
                    Let's Get in Touch
                </h2>
                <p>
                    We would love to hear from you! Please fill out the form below.
                </p>
            </Animated>
            <div className="flex flex-col lg:flex-row justify-center m-10 shadow-md border-1 border-[#CED4DA] bg-white w-fit mx-[20px] mx-auto">
                <Animated type="slide-from-bottom" delay={0.4} className={"p-10"}>
                    <form className="max-w-[450px] mx-auto">
                        <p className="w-fit text-[1.2em] text-(--secondary-color)">Send us a Message</p>
                        <div className="flex flex-row gap-4 mt-5 mb-5">
                            <div className="w-full">
                                <p className="my-1 text-[0.9em] text-left font-normal">Name</p>
                                <input type="text" placeholder="Enter your name" name="name" className="px-5 py-2 w-full shadow-sm border-1 border-[#CED4DA] outline-(--accent-color) rounded-md focus:border-(--primary-color) focus:outline-5 transition-outline duration-200" required />
                            </div>
                            <div className="w-full">
                                <p className="my-1 text-[0.9em] text-left font-normal">Email</p>
                                <input type="email" placeholder="Enter a valide email address" name="email" className="px-5 py-2 w-full shadow-sm border-1 border-[#CED4DA] outline-(--accent-color) rounded-md focus:border-(--primary-color) focus:outline-5 transition-outline duration-200" required />
                            </div>
                        </div>
                        <div className="mb-5">
                            <p className="my-1 text-[0.9em] text-left font-normal">Subject</p>
                            <input type="email" placeholder="Enter your subject" name="email" className="px-5 py-2 w-full shadow-sm border-1 border-[#CED4DA] outline-(--accent-color) rounded-md focus:border-(--primary-color) focus:outline-5 transition-outline duration-200" required />
                        </div>
                        <div>
                            <p className="my-1 text-[0.9em] text-left font-normal">Message</p>
                            <textarea name="message" rows="5" placeholder="Enter your message" className="px-5 py-2 resize-none shadow-sm border-1 border-[#CED4DA] outline-(--accent-color) rounded-md focus:border-(--primary-color) focus:outline-5 transition-outline duration-200 w-full" required></textarea>
                        </div>
                        <button className="w-full py-3 bg-(--primary-color) rounded-md text-white mt-5">
                            Submit
                        </button>
                    </form>
                </Animated>
                <div className="min-h-full flex flex-col px-10 justify-around bg-(--secondary-color) font-light text-white">
                    <Animated type="slide-from-bottom" className="w-fit text-[1.2em] my-10 lg:my-0">Contact Information</Animated>
                    <Animated type="slide-from-bottom" delay={0.4} className="ml-2">
                        <div className="flex gap-3">
                            <FontAwesomeIcon icon={"fa-solid fa-location-dot"} className="text-white text-[1.2em]" />
                            <span className="text-[0.9em] text-left">9th Street Sinkor, 1000 Monrovia 10, Liberia</span>
                        </div>
                        <br />
                        <div className="flex gap-3">
                            <FontAwesomeIcon icon={"fa-solid fa-envelope"} className="text-white text-[1.1em]" />
                            <span className="text-[0.9em] text-left">raqnalconsultancy@gmail.com</span>
                        </div>
                        <br />
                        <div className="flex gap-3">
                            <FontAwesomeIcon icon={"fa-solid fa-phone"} className="text-white text-[1.1em]" />
                            <span className="text-[0.9em] text-left">+91-7600300778, +231-776530971</span>
                        </div>
                    </Animated>
                    <div className="w-fit mx-0 flex items-center gap-x-2 my-5 my-15 lg:my-0">
                        <Animated type="slide-from-bottom" duration={0.3} className="flex items-center justify-center text-white text-[1em] text-center h-8 w-8 border-1 rounded-full cursor-pointer hover:bg-white hover:text-(--secondary-color) duration-200">
                            <FontAwesomeIcon icon="fa-brands fa-facebook-f" />
                        </Animated>
                        <Animated type="slide-from-bottom" delay={0.3} duration={0.3} className="flex items-center justify-center text-white text-[1em] text-center h-8 w-8 border-1 rounded-full cursor-pointer hover:bg-white hover:text-(--secondary-color) duration-200">
                            <FontAwesomeIcon icon="fa-brands fa-instagram" />
                        </Animated>
                        <Animated type="slide-from-bottom" delay={0.4} duration={0.3} className="flex items-center justify-center text-white text-[1em] text-center h-8 w-8 border-1 rounded-full cursor-pointer hover:bg-white hover:text-(--secondary-color) duration-200">
                            <FontAwesomeIcon icon="fa-brands fa-linkedin-in" />
                        </Animated>
                        <Animated type="slide-from-bottom" delay={0.5} duration={0.3} className="flex items-center justify-center text-white text-[1em] text-center h-8 w-8 border-1 rounded-full cursor-pointer hover:bg-white hover:text-(--secondary-color) duration-200">
                            <FontAwesomeIcon icon="fa-brands fa-twitter" />
                        </Animated>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Contact;