import { useParams } from "react-router-dom";
import PageWrapper from "../../comoponents/PageWrapper";
import authRequestHandler from "../../helpers/authRequestHandler";
import { useEffect, useState } from "react";
import BASE_URL from "../../utils/config";

const ApplicationReview = () => {
    const { id } = useParams();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [application, setApplication] = useState([]);

    const fetchApplicationDetails = async () => {
        try {
            setLoading(true);
            const res = await authRequestHandler.get(
                `/application/${id}`
            );
            console.log(res.data);
            setApplication(res.data);
        } catch (err) {
            setError("Failed to fetch applications");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchApplicationDetails();
        console.log(application);
    }, []);

    return (
        <PageWrapper>
            <div className="w-full mx-auto">
                <div className="flex items-center px-10 py-5 mb-5 space-x-6 bg-white rounded-lg shadow">
                    <img
                    src={`${BASE_URL + application.passportPhoto}`}
                    alt="Profile"
                    className="w-24 h-24 rounded-full shadow-md"
                    />
                    <div>
                        <h2 className="text-xl text-(--secondary-color) font-bold mb-1">{application.fullName}</h2>
                        <p className="mb-1 text-sm font-medium text-gray-500">{application.email}</p>
                        <p className="text-sm text-gray-500">{application.address}</p>
                    </div>
                </div>

                <div className="px-10 py-5 mb-5 bg-white rounded-lg shadow">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-md font-semibold mb-4 text-(--secondary-color)">Personal Information</h3>
                    </div>
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                        {application && Object.entries(application).map(([key, value]) => (
                            <div key={key} className="space-y-1">
                                <p className="text-xs font-bold text-gray-400 uppercase">{key.replace(/([A-Z])/g, ' $1')}</p>
                                <p className="font-medium text-gray-600 text-md">{key == "role" ? value == "admin" ? "Admin" : "Agent" : value}</p>
                            </div>
                        ))}
                    </div>
                </div>
                {/* <div className="px-10 py-5 bg-white rounded-lg shadow">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-md font-semibold mb-4 text-(--secondary-color)">Security Information</h3>
                        <button className="cursor-pointer text-sm text-gray-500 hover:text-(--primary-color) duration-200 flex items-center gap-1">
                            <FontAwesomeIcon icon="pen-to-square" /> Edit
                        </button>
                    </div>
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                            <div className="space-y-1">
                                <p className="text-xs font-bold text-gray-400 uppercase">Current Password</p>
                                <input type={isPasswordVisible ? "text" : "password"} value={userSecurityInfo.password} className="w-full font-medium text-gray-600 cursor-pointer text-md" readOnly onMouseOver={() => setIsPasswordVisible(true)} onMouseOut={() => setIsPasswordVisible(false)} />
                            </div>
                    </div>
                </div> */}
            </div>
        </PageWrapper>
    )
}

export default ApplicationReview;