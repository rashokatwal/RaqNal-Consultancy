import { homeAssets } from "../../assets/assets";

const Founder = () => {
    return (
        <div className="text-center my-25">
            <div className="relative w-full text-center m-auto mt-20">
                <h1 className="text-[1em] md:text-[1.2em] font-medium text-(--secondary-color)">FOUNDER</h1>
                <h2 className="text-[1.5em]/10 md:text-[2em] font-medium text-(--secondary-color) my-3">
                    Meet the Visionary Behind Our Success
                </h2>
                {/* <p>Enhance your skills with our expert-led courses. Learn from industry leaders and earn certification to advance your career.</p> */}
                <div className="flex items-center w-fit m-auto mt-15 gap-x-15">
                    <img src={homeAssets.founder} className="w-[600px] rounded-md" />
                    <div className="text-left">
                        <h2 className="text-[2em]/10 md:text-[2.5em] font-bold text-(--secondary-color) my-10 mb-3">
                            Varney S. Butler
                        </h2>
                        <p>President & Chief Executive Officer</p>
                        <div>
                            <span>
                                
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Founder;