import PageWrapper from "../../comoponents/PageWrapper";

const ProfilePage = () => {
  return (
    <PageWrapper>
        <div className="w-full mx-auto">
        <div className="flex items-center space-x-6 mb-6 bg-white shadow rounded-lg p-5">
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

        <div className="bg-white shadow rounded-lg p-5">
            <h3 className="text-md font-semibold mb-4 text-gray-700">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 px-5">
                <div>
                    <p className="text-sm text-gray-500">Full Name</p>
                    <p className="font-medium text-gray-800">Varney S. Butler</p>
                </div>
                <div>
                    <p className="text-sm text-gray-500">Role</p>
                    <p className="font-medium text-gray-800">Admin</p>
                </div>
                <div>
                    <p className="text-sm text-gray-500">Phone</p>
                    <p className="font-medium text-gray-800">+231-XXX-XXXX</p>
                </div>
                <div>
                    <p className="text-sm text-gray-500">Joined</p>
                    <p className="font-medium text-gray-800">March 12, 2023</p>
                </div>
            </div>

            <div className="mt-6 flex space-x-4">
            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                Edit Profile
            </button>
            <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded hover:bg-gray-200">
                Change Password
            </button>
            </div>
        </div>
        </div>
    </PageWrapper>
  );
};

export default ProfilePage;