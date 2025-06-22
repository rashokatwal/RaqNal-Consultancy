import { homeAssets } from "../../assets/assets";

const LoginForm = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-[url('../src/assets/Home/bg1.png')] p-5">
            <div className="w-full max-w-md bg-(--background-color) rounded-lg shadow-md p-8">
                <img src={homeAssets.logo} className="min-w-[150px] max-w-[150px] mb-10 mx-auto"/>
                {/* <h2 className="text-2xl font-bold text-center mb-6 text-(--secondary-color)">Login</h2> */}
                <form>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-(--secondary-color) mb-2" htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            className="w-full px-3 py-2 border border-gray-400 rounded focus:outline-none focus:ring focus:ring-(--primary-color)"
                            // placeholder="Enter your email"
                            required
                        />
                    </div>
                    <div className="mb-6">
                        <label className="block text-sm font-medium text-(--secondary-color) mb-2" htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            className="w-full px-3 py-2 border border-gray-400 rounded focus:outline-none focus:ring focus:ring-(--primary-color)"
                            // placeholder="Enter your password"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-(--primary-color) text-white py-2 rounded cursor-pointer hover:opacity-90 transition duration-200"
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
}

export default LoginForm;