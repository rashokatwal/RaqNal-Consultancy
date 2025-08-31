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
            setApplication(res.data);
        } catch (err) {
            setError("Failed to fetch applications");
        } finally {
            setLoading(false);
        }
    }

    const formatDate = (isoDate) => {
        const date = new Date(isoDate);
        return date.toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    };

    useEffect(() => {
        fetchApplicationDetails();
        console.log(application);
    }, []);

    return (
        <PageWrapper>
            {!loading && <div className="w-full mx-auto">
                <div className="flex items-center px-10 py-5 mb-5 space-x-6 bg-white rounded-lg shadow">
                    <img
                    src={`${BASE_URL + application.files.passportPhoto}`}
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
                            key !== "files" ? <div key={key} className="space-y-1">
                                <p className="text-xs font-bold text-gray-400 uppercase">{key == "createdAt" ? "Submitted On" : key.replace(/([A-Z])/g, ' $1')}</p>
                                <p className="font-medium text-gray-600 text-md">{key == "createdAt" ? formatDate(value) : value}</p>
                            </div> : null
                        ))}
                    </div>
                </div>
                <div className="px-10 py-5 bg-white rounded-lg shadow">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-md font-semibold mb-4 text-(--secondary-color)">Documents</h3>
                        <button className="cursor-pointer text-sm text-gray-500 hover:text-(--primary-color) duration-200 flex items-center gap-1">
                            {/* <FontAwesomeIcon icon="pen-to-square" /> Edit */}
                        </button>
                    </div>
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                        <div className="space-y-1">
                            {application && Object.entries(application.files).map(([key, value]) => (
                                <div key={key} className="space-y-1">
                                    <p className="my-10 text-xs font-bold text-gray-400 uppercase">{key.replace(/([A-Z])/g, ' $1')}</p>
                                    <div className="relative w-full">
                                        {
                                        typeof(value) == "object" ? value.map((file, index) => (
                                            <iframe 
                                                key={index}
                                                className="mx-auto flex mb-10 min-w-[100%] h-100"
                                                src={BASE_URL + file}
                                            ></iframe>
                                        ))
                                        : 
                                        <iframe 
                                            className="flex mx-auto h-100 w-200"
                                            src={BASE_URL + value}
                                        ></iframe>
                                    }
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>}
        </PageWrapper>
    )
}

export default ApplicationReview;