import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import PageWrapper from "../../comoponents/PageWrapper";
import { useState } from "react";
import { useAuthContext } from "../../hooks/useAuthContext";

const ProfilePage = () => {
    const userPersonalInfo = {
        firstName: "Varney S.",
        lastName: "Butler",
        role: "Admin",
        email: "varney@abc.xyz",
        phone: "+91 12345 67890",
        joined: "July 20, 2025",
    }

    const userSecurityInfo = {
        password: "123456789"
    }

    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    const user = useAuthContext().user;

    return (
        <PageWrapper>
            <div className="w-full mx-auto">
                <div className="flex items-center px-10 py-5 mb-5 space-x-6 bg-white rounded-lg shadow">
                    <img
                    src="..\..\src\assets\default-applicant.jpg"
                    alt="Profile"
                    className="w-24 h-24 rounded-full shadow-md"
                    />
                    <div>
                        <h2 className="text-xl text-(--secondary-color) font-bold">{`${user?.firstName} ${user?.lastName}`}</h2>
                        <p className="font-medium text-gray-600">{user?.role == "admin" ? "Admin" : "Agent"}</p>
                        <p className="text-sm text-gray-500">{user?.email}</p>
                    </div>
                </div>

                <div className="px-10 py-5 mb-5 bg-white rounded-lg shadow">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-md font-semibold mb-4 text-(--secondary-color)">Personal Information</h3>
                        <button className="cursor-pointer text-sm text-gray-500 hover:text-(--primary-color) duration-200 flex items-center gap-1">
                            <FontAwesomeIcon icon="pen-to-square" /> Edit
                        </button>
                    </div>
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                        {user && Object.entries(user).map(([key, value]) => (
                            <div key={key} className="space-y-1">
                                <p className="text-xs font-bold text-gray-400 uppercase">{key.replace(/([A-Z])/g, ' $1')}</p>
                                <p className="font-medium text-gray-600 text-md">{value}</p>
                            </div>
                        ))}
                    </div>

                    {/* <div className="flex mt-6 space-x-4">
                        <button className="px-4 py-2 text-white bg-blue-600 rounded hover:bg-blue-700">
                            Edit Profile
                        </button>
                        <button className="px-4 py-2 text-gray-700 bg-gray-100 rounded hover:bg-gray-200">
                            Change Password
                        </button>
                    </div> */}
                </div>
                <div className="px-10 py-5 bg-white rounded-lg shadow">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-md font-semibold mb-4 text-(--secondary-color)">Security Information</h3>
                        <button className="cursor-pointer text-sm text-gray-500 hover:text-(--primary-color) duration-200 flex items-center gap-1">
                            <FontAwesomeIcon icon="pen-to-square" /> Edit
                        </button>
                    </div>
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                        {/* {userPersonalInfo && Object.entries(userPersonalInfo).map(([key, value]) => ( */}
                            <div className="space-y-1">
                                <p className="text-xs font-bold text-gray-400 uppercase">Current Password</p>
                                <input type={isPasswordVisible ? "text" : "password"} value={userSecurityInfo.password} className="w-full font-medium text-gray-600 cursor-pointer text-md" readOnly onMouseOver={() => setIsPasswordVisible(true)} onMouseOut={() => setIsPasswordVisible(false)} />
                            </div>
                        {/* ))} */}
                    </div>

                    {/* <div className="flex mt-6 space-x-4">
                        <button className="px-4 py-2 text-white bg-blue-600 rounded hover:bg-blue-700">
                            Edit Profile
                        </button>
                        <button className="px-4 py-2 text-gray-700 bg-gray-100 rounded hover:bg-gray-200">
                            Change Password
                        </button>
                    </div> */}
                </div>
            </div>
        </PageWrapper>
    );
};

export default ProfilePage;