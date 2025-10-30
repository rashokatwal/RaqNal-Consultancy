import { useState } from "react";
import { homeAssets } from "../../assets/assets";
import { useSignin } from "../../hooks/useSignIn";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faLock } from "@fortawesome/free-solid-svg-icons";

const LoginForm = () => {
    const [ email, setEmail ] = useState("");
    const [ password, setPassword ] = useState("");
    const { signin } = useSignin();

     const handleSignIn = async (e) => {
        e.preventDefault();
        await signin(email, password);
    }

    const InputField = ({ icon, label, ...props }) => (
        <div>
            <p className="mb-1 text-xs font-medium">{label}</p>
            <div className="relative">
                <FontAwesomeIcon icon={icon} className="absolute text-gray-400 transform -translate-y-1/2 left-3 top-1/2" />
                <input {...props} className="w-full pl-10 p-3 px-5 py-2 border-2 border-gray-300 rounded-md focus:border-(--secondary-color) duration-200" />
            </div>
        </div>
    );

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-[url('../src/assets/Home/bg1.png')] p-5">
            <img src={homeAssets.logo} className="min-w-[150px] max-w-[150px] mb-2 mx-auto"/>
            <div className="w-full max-w-md p-8">
                <h2 className="mb-2 text-2xl font-bold text-center text-white">Login</h2>
                <p className="mb-6 text-xs font-medium text-center text-gray-300">Please enter your credentials to proceed.</p>
                <form>
                    <div className="space-y-5">
                        <div>
                            <p className="mb-1 text-xs font-medium text-gray-300">Email</p>
                            <div className="relative">
                                <FontAwesomeIcon icon={faEnvelope} className="absolute text-gray-400 transform -translate-y-1/2 left-3 top-1/2" />
                                <input type="text" name="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full text-sm pl-10 p-3 px-5 py-2 border-2 border-gray-300 text-gray-300 focus:border-(--primary-color) outline-0 duration-200" />
                            </div>
                        </div>
                        <div>
                            <p className="mb-1 text-xs font-medium text-gray-300">Password</p>
                            <div className="relative">
                                <FontAwesomeIcon icon={faLock} className="absolute text-gray-400 transform -translate-y-1/2 left-3 top-1/2" />
                                <input type="password" name="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full text-sm pl-10 p-3 px-5 py-2 border-2 border-gray-300 text-gray-300 focus:border-(--primary-color) outline-0 duration-200" />
                            </div>
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-(--primary-color) text-white py-2 mt-10 rounded cursor-pointer hover:opacity-90 transition duration-200"
                        onClick={handleSignIn}
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
}

export default LoginForm;