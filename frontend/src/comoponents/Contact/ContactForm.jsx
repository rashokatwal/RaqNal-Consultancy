import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Animated } from "../../contexts/AnimationContext";

const ContactForm = () => {
    return (
        <div className="w-fit mx-auto my-10">
            <Animated type="slide-from-bottom" className="font-semibold text-center text-[1.3em] text-(--secondary-color) mx-[20px]">Any questions or remarks? Just write us a message!</Animated>
            <Animated type="slide-from-bottom" delay={0.4} className={"mx-[20px]"}>
                <form className="max-w-[450px] mx-auto">
                    <div className="flex flex-row gap-4 mt-5 mb-5">
                        <div className="w-full">
                            <p className="my-1 text-[0.9em] font-normal">Name</p>
                            <input type="text" placeholder="Enter your name" name="name" className="px-5 py-2 w-full shadow-sm border-1 border-[#CED4DA] outline-(--accent-color) rounded-md focus:border-(--primary-color) focus:outline-5 transition-outline duration-200" required />
                        </div>
                        <div className="w-full">
                            <p className="my-1 text-[0.9em] font-normal">Email</p>
                            <input type="email" placeholder="Enter a valide email address" name="email" className="px-5 py-2 w-full shadow-sm border-1 border-[#CED4DA] outline-(--accent-color) rounded-md focus:border-(--primary-color) focus:outline-5 transition-outline duration-200" required />
                        </div>
                    </div>
                    <div className="mb-5">
                        <p className="my-1 text-[0.9em] font-normal">Subject</p>
                        <input type="email" placeholder="Enter your subject" name="email" className="px-5 py-2 w-full shadow-sm border-1 border-[#CED4DA] outline-(--accent-color) rounded-md focus:border-(--primary-color) focus:outline-5 transition-outline duration-200" required />
                    </div>
                    <div>
                        <p className="my-1 text-[0.9em] font-normal">Message</p>
                        <textarea name="message" rows="5" placeholder="Enter your message" className="px-5 py-2 resize-none shadow-sm border-1 border-[#CED4DA] outline-(--accent-color) rounded-md focus:border-(--primary-color) focus:outline-5 transition-outline duration-200 w-full" required></textarea>
                    </div>
                    <button className="w-full py-3 bg-(--primary-color) rounded-md text-white mt-5">
                        Submit
                    </button>
                </form>
            </Animated>
            <Animated className="flex flex-col md:flex-row items-center md:items-start justify-center md:gap-15 lg:gap-30 relative mt-20 md:mt-35 bg-(--accent-color) p-10 rounded-md mx-[20px]">
                <Animated type="slide-from-bottom" className=" flex flex-col items-center justify-center gap-2 mb-5 mt-4 md:mt-[-12%] flex-1">
                    <div className="flex items-center justify-center bg-(--primary-color) rounded-full h-25 w-25 mb-5">
                        <FontAwesomeIcon icon={"fa-solid fa-location-dot"} className="text-white text-[2.5em]" />
                    </div>
                    <h2 className="text-[1.2em] text-(--secondary-color) font-semibold">ADDRESS</h2>
                    <p className="text-center whitespace-nowrap">
                        9th Street Sinkor,<br />1000 Monrovia 10, Liberia
                    </p>
                </Animated>
                <Animated type="slide-from-bottom" delay={0.4} className=" flex flex-col items-center justify-center gap-2 mb-5 mt-5 md:mt-[-12%] flex-1">
                    <div className="flex items-center justify-center bg-(--primary-color) rounded-full h-25 w-25 mb-5">
                        <FontAwesomeIcon icon={"fa-solid fa-envelope"} className="text-white text-[2.5em]" />
                    </div>
                    <h2 className="text-[1.2em] text-(--secondary-color) font-semibold">EMAIL</h2>
                    <p className="text-center whitespace-nowrap">
                        raqnalconsultancy@gmail.com
                    </p>
                </Animated>
                <Animated type="slide-from-bottom" delay={0.6} className=" flex flex-col items-center justify-center gap-2 mb-5 mt-5 md:mt-[-12%] flex-1">
                    <div className="flex items-center justify-center bg-(--primary-color) rounded-full h-25 w-25 mb-5">
                        <FontAwesomeIcon icon={"fa-solid fa-phone"} className="text-white text-[2.5em]" />
                    </div>
                    <h2 className="text-[1.2em] text-(--secondary-color) font-semibold">PHONE</h2>
                    <p className="text-center whitespace-nowrap">
                        +91-7600300778<br />
                        +231-776530971
                    </p>
                </Animated>
            </Animated>
        </div>
    )
}

export default ContactForm;