import PageWrapper from "../../comoponents/PageWrapper";

const ProfilePage = () => {
    const userPersonalInfo = {
        firstName: "Varney S.",
        lastName: "Butler",
        role: "Admin",
        email: "varney@example.com",
        phone: "+231-XXX-XXXX",
        joined: "March 12, 2023",
    }
    return (
        <PageWrapper>
            <div className="w-full mx-auto">
                <div className="flex items-center space-x-6 mb-6 bg-white shadow rounded-lg py-5 px-10">
                    <img
                    src="..\..\src\assets\default-applicant.jpg"
                    alt="Profile"
                    className="w-24 h-24 rounded-full shadow-md"
                    />
                    <div>
                        <h2 className="text-xl text-(--secondary-color) font-bold">Varney S. Butler</h2>
                        <p className="text-gray-600 font-medium">Admin</p>
                        <p className="text-gray-500 text-sm">varney@example.com</p>
                    </div>
                </div>

                <div className="bg-white shadow rounded-lg py-5 px-10">
                    <h3 className="text-md font-semibold mb-4 text-gray-700">Personal Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {userPersonalInfo && Object.entries(userPersonalInfo).map(([key, value]) => (
                            <div key={key} className="space-y-1">
                                <p className="text-xs font-bold text-gray-400 uppercase">{key.replace(/([A-Z])/g, ' $1')}</p>
                                <p className="text-md font-medium text-(--secondary-color)">{value}</p>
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
            </div>
        </PageWrapper>
    );
};

export default ProfilePage;