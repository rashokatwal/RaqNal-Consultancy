const ContactForm = () => {
    return (
        <div className="w-fit mx-auto my-10">
            <form>
                <h2 className="font-semibold text-center text-[1.3em] text-(--secondary-color)">Any questions or remarks? Just write us a message!</h2>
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
        </div>
    )
}

export default ContactForm;