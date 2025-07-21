import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import PageWrapper from "../../comoponents/PageWrapper";
import { useState } from "react";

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

    return (
        <PageWrapper>
            <div className="w-full mx-auto">
                <div className="flex items-center space-x-6 mb-5 bg-white shadow rounded-lg py-5 px-10">
                    <img
                    src="..\..\src\assets\default-applicant.jpg"
                    alt="Profile"
                    className="w-24 h-24 rounded-full shadow-md"
                    />
                    <div>
                        <h2 className="text-xl text-(--secondary-color) font-bold">{`${userPersonalInfo.firstName} ${userPersonalInfo.lastName}`}</h2>
                        <p className="text-gray-600 font-medium">{userPersonalInfo.role}</p>
                        <p className="text-gray-500 text-sm">{userPersonalInfo.email}</p>
                    </div>
                </div>

                <div className="bg-white shadow rounded-lg py-5 px-10 mb-5">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-md font-semibold mb-4 text-(--secondary-color)">Personal Information</h3>
                        <button className="cursor-pointer text-sm text-gray-500 hover:text-(--primary-color) duration-200 flex items-center gap-1">
                            <FontAwesomeIcon icon="pen-to-square" /> Edit
                        </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {userPersonalInfo && Object.entries(userPersonalInfo).map(([key, value]) => (
                            <div key={key} className="space-y-1">
                                <p className="text-xs font-bold text-gray-400 uppercase">{key.replace(/([A-Z])/g, ' $1')}</p>
                                <p className="text-md font-medium text-gray-600">{value}</p>
                            </div>
                        ))}
                    </div>

                    {/* <div className="mt-6 flex space-x-4">
                        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                            Edit Profile
                        </button>
                        <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded hover:bg-gray-200">
                            Change Password
                        </button>
                    </div> */}
                </div>
                <div className="bg-white shadow rounded-lg py-5 px-10">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-md font-semibold mb-4 text-(--secondary-color)">Security Information</h3>
                        <button className="cursor-pointer text-sm text-gray-500 hover:text-(--primary-color) duration-200 flex items-center gap-1">
                            <FontAwesomeIcon icon="pen-to-square" /> Edit
                        </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* {userPersonalInfo && Object.entries(userPersonalInfo).map(([key, value]) => ( */}
                            <div className="space-y-1">
                                <p className="text-xs font-bold text-gray-400 uppercase">Current Password</p>
                                <input type={isPasswordVisible ? "text" : "password"} value={userSecurityInfo.password} className="text-md w-full font-medium text-gray-600 cursor-pointer" readOnly onMouseOver={() => setIsPasswordVisible(true)} onMouseOut={() => setIsPasswordVisible(false)} />
                            </div>
                        {/* ))} */}
                    </div>

                    {/* <div className="mt-6 flex space-x-4">
                        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                            Edit Profile
                        </button>
                        <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded hover:bg-gray-200">
                            Change Password
                        </button>
                    </div> */}
                </div>
            </div>
        </PageWrapper>
    );
};

export default ProfilePage;