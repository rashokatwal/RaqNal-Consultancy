import { useParams } from "react-router-dom";
import PageWrapper from "../../comoponents/PageWrapper";
import authRequestHandler from "../../helpers/authRequestHandler";
import { useEffect, useState } from "react";
import BASE_URL from "../../utils/config";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const ApplicationReview = () => {
    const { id } = useParams();
    const [pageLoading, setPageLoading] = useState(true);
    const [fileLoading, setFileLoading] = useState(false);
    const [fileUrl, setFileUrl] = useState("");
    const [error, setError] = useState("");
    const [application, setApplication] = useState([]);
    const [isModelOpen, setIsModelOpen] = useState(false);
    const [thumbnailUrl, setThumbnailUrl] = useState("");

    const fetchApplicationDetails = async () => {
        try {
            setPageLoading(true);
            const res = await authRequestHandler.get(`/application/${id}`);
            setApplication(res.data);
            console.log(res.data);
            setThumbnailUrl(await fetchFile(res.data.files.passportPhotoThumbnail));
        } catch (err) {
            setError("Failed to fetch applications");
        } finally {
            setPageLoading(false);
        }
    };

    const fetchFile = async (fileName) => {
        try {
            setFileLoading(true);
            const res = await authRequestHandler.get(`/files/${id}/${fileName}`, {
                responseType: "blob",
            });
            console.log(res.data);
            return(URL.createObjectURL(res.data));
        } catch (err) {
            console.error("Failed to fetch file", err);
        }
        finally {
            setFileLoading(false);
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
    }, []);

    return (
        <PageWrapper>
            {!pageLoading && (
                <div className="w-full mx-auto">
                    {/* Profile Header */}
                    <div className="flex items-center px-10 py-5 mb-5 space-x-6 bg-white rounded-lg shadow">
                        <img
                            src={thumbnailUrl}
                            alt="Profile"
                            className="w-24 h-24 rounded-full shadow-md"
                        />
                        <div>
                            <h2 className="text-xl text-(--secondary-color) font-bold mb-1">
                                {application.fullName}
                            </h2>
                            <p className="mb-1 text-sm font-medium text-gray-500">
                                {application.email}
                            </p>
                            <p className="text-sm text-gray-500">
                                {application.address}
                            </p>
                        </div>
                    </div>

                    {/* Personal Info */}
                    <div className="px-10 py-5 mb-5 bg-white rounded-lg shadow">
                        <h3 className="text-md font-semibold mb-4 text-(--secondary-color)">
                            Personal Information
                        </h3>
                        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                            {application &&
                                Object.entries(application).map(([key, value]) =>
                                    key !== "files" ? (
                                        <div key={key} className="space-y-1">
                                            <p className="text-xs font-bold text-gray-400 uppercase">
                                                {key === "createdAt"
                                                    ? "Submitted On"
                                                    : key.replace(/([A-Z])/g, " $1")}
                                            </p>
                                            <p className="font-medium text-gray-600 text-md">
                                                {key === "createdAt"
                                                    ? formatDate(value)
                                                    : value}
                                            </p>
                                        </div>
                                    ) : null
                                )}
                        </div>
                    </div>

                    {/* Documents */}
                    <div className="px-10 py-5 bg-white rounded-lg shadow">
                        <h3 className="text-lg font-semibold text-(--secondary-color) mb-6">
                            Documents
                        </h3>

                        <div className="grid gap-x-5 gap-y-5 md:grid-cols-2 lg:grid-cols-3">
                            {application &&
                                Object.entries(application.files).map(([key, value]) => (
                                    <div
                                        key={key}
                                        className="p-0 transition rounded-xl bg-gray-50"
                                    >
                                        <p className="mb-3 text-xs font-bold text-gray-500 uppercase">
                                            {key.replace(/([A-Z])/g, " $1")}
                                        </p>

                                        <div className="space-y-3">
                                            {Array.isArray(value) ? (
                                                value.length > 0 ? (
                                                    value.map((file, index) => (
                                                        <button
                                                            key={index}
                                                            className="w-full p-2 text-sm text-left border rounded-md cursor-pointer hover:bg-gray-100"
                                                            onClick={async () =>{
                                                                // setSelectedFile(BASE_URL + file)
                                                                setIsModelOpen(true);
                                                                setFileUrl(await fetchFile(file));
                                                            }}
                                                        >
                                                            📄 File {index + 1}
                                                        </button>
                                                    ))
                                                ) : (
                                                    <p className="text-xs italic text-gray-400">
                                                        No files uploaded
                                                    </p>
                                                )
                                            ) : value ? (
                                                <button
                                                    className="w-full p-2 text-sm text-left border rounded-md cursor-pointer hover:bg-gray-100"
                                                    onClick={async () =>{
                                                        // setSelectedFile(BASE_URL + value)
                                                        setIsModelOpen(true);
                                                        setFileUrl(await fetchFile(value));
                                                    }}
                                                >
                                                    📄 View File
                                                </button>
                                            ) : (
                                                <p className="text-xs italic text-gray-400">
                                                    No file uploaded
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                        </div>
                    </div>

                    {/* Iframe Modal */}
                    {isModelOpen && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
                            <div className="relative w-11/12 max-w-4xl bg-white shadow-xl rounded-2xl h-5/6">
                                {/* Close button */}
                                <button
                                    onClick={() => {
                                        URL.revokeObjectURL(fileUrl);
                                        setFileUrl("");
                                        setIsModelOpen(false);
                                    }}
                                    className="absolute px-3 py-1 text-white bg-red-500 rounded-md cursor-pointer top-3 right-5"
                                >
                                    <FontAwesomeIcon icon="fa-solid fa-xmark" />
                                </button>

                                {!fileLoading ? fileUrl.match(/\.(jpeg|jpg|png|png|gif)$/i) ? (
                                    <div className="w-full h-full p-5 overflow-auto">
                                        <img
                                            src={fileUrl}
                                            alt="Preview"
                                            className="object-contain w-full h-auto rounded-md"
                                        />
                                    </div>
                                ) : (
                                    <iframe
                                        src={fileUrl}
                                        className="w-full h-full mx-auto rounded-md"
                                        title="Document Preview"
                                    />
                                ) : 
                                <div className="flex flex-col items-center justify-center h-full">
                                    <div className="w-12 h-12 mb-4 border-4 border-(--primary-color) rounded-full border-t-white animate-spin"></div>
                                </div>}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </PageWrapper>
    );
};

export default ApplicationReview;