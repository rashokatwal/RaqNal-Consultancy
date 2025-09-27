import { useParams } from "react-router-dom";
import PageWrapper from "../../comoponents/PageWrapper";
import authRequestHandler from "../../helpers/authRequestHandler";
import { useEffect, useState } from "react";
import BASE_URL from "../../utils/config";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useNavigation } from "../../contexts/NavigationContext";

const ApplicationReview = () => {
    const { id } = useParams();
    const { navigate } = useNavigation();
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
            return(URL.createObjectURL(res.data));
        } catch (err) {
            console.error("Failed to fetch file", err);
        }
        finally {
            setTimeout(() => {
                setFileLoading(false);
            }, 5000)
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
                <div className="relative w-full mx-auto">
                    {/* Profile Header */}
                    <div className="flex items-center justify-between px-10 py-5 mb-5 space-x-6 bg-white rounded-lg shadow">
                        <div className="flex items-center space-x-6">
                            <img
                                src={thumbnailUrl}
                                alt="Profile"
                                className="w-24 h-24 rounded-full"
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
                        <div className="flex items-center gap-4">
                            <button className="relative text-(--secondary-color) bg-(--accent-color) cursor-pointer rounded-full h-12 w-12 hover:opacity-90 duration-250 before:content-['Assignment_Details'] before:text-black before:absolute before:-top-10 before:left-1/2 before:-translate-x-1/2 before:bg-white before:px-2 before:py-1 before:rounded before:text-xs before:whitespace-nowrap before:opacity-0 before:transition-opacity before:duration-200 before:shadow-md before:z-10 hover:bg-(--primary-color) hover:text-white hover:before:opacity-100">
                                <FontAwesomeIcon icon={"fa-solid fa-user-tie"} size="lg" />
                            </button>
                            <button className="relative text-(--secondary-color) bg-(--accent-color) cursor-pointer rounded-full h-12 w-12 hover:opacity-90 duration-250 before:content-['Download_Zip_File'] before:text-black before:absolute before:-top-10 before:left-1/2 before:-translate-x-1/2 before:bg-white before:px-2 before:py-1 before:rounded before:text-xs before:whitespace-nowrap before:opacity-0 before:transition-opacity before:duration-200 before:shadow-md before:z-10 hover:bg-(--primary-color) hover:text-white hover:before:opacity-100">
                                <FontAwesomeIcon icon={"fa-solid fa-download"} size="lg" />
                            </button>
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
                                    key !== "files" && key !== "updatedAt" && key !== "__v" && key !== "assignedTo" ? (
                                        <div key={key} className="space-y-1">
                                            <p className="text-xs font-bold text-gray-400 uppercase">
                                                {key === "createdAt"
                                                    ? "Submitted On"
                                                    : key.replace(/([A-Z])|_/g, " $1")}
                                            </p>
                                            <p className={`font-medium text-gray-600 text-md`} >
                                                {key === "createdAt" || key === "dob"
                                                    ? formatDate(value)
                                                    : value}
                                            </p>
                                        </div>
                                    ) : null
                                )
                            }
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
                                                            className="flex items-center w-full px-4 py-4 text-left bg-white border border-gray-200 rounded-xl cursor-pointer transition-all duration-250 hover:border-(--primary-color) hover:translate-y-[-2px] active:translate-y-0 group"
                                                            onClick={async () => {
                                                                setIsModelOpen(true);
                                                                setFileUrl(await fetchFile(file));
                                                            }}
                                                        >
                                                            <div className="flex items-center justify-center w-10 h-10 mr-4 bg-(--accent-color) rounded-lg group-hover:bg-(--primary-color) group-hover:text-white transition-colors duration-250">
                                                                <FontAwesomeIcon 
                                                                    icon={"fa-solid fa-file"} 
                                                                    className="text-(--secondary-color) group-hover:text-white transition-colors duration-250" 
                                                                />
                                                            </div>
                                                            <div className="flex-1 min-w-0">
                                                                <div className="font-semibold text-gray-800 truncate">File {index + 1}</div>
                                                                <div className="mt-1 text-xs text-gray-500">Click to view</div>
                                                            </div>
                                                            <FontAwesomeIcon 
                                                                icon={"fa-solid fa-chevron-right"} 
                                                                className="text-gray-400 group-hover:text-(--primary-color) group-hover:translate-x-1 transition-all duration-250" 
                                                            />
                                                        </button>
                                                    ))
                                                ) : (
                                                    <p className="text-xs italic text-gray-400">
                                                        No files uploaded
                                                    </p>
                                                )
                                            ) : value ? (
                                                <button
                                                    // key={index}
                                                    className="flex items-center w-full px-4 py-4 text-left bg-white border border-gray-200 rounded-xl cursor-pointer transition-all duration-250 hover:border-(--primary-color) hover:translate-y-[-2px] active:translate-y-0 group"
                                                    onClick={async () => {
                                                        setIsModelOpen(true);
                                                        setFileUrl(await fetchFile(value));
                                                    }}
                                                >
                                                    <div className="flex items-center justify-center w-10 h-10 mr-4 bg-(--accent-color) rounded-lg group-hover:bg-(--primary-color) group-hover:text-white transition-colors duration-250">
                                                        <FontAwesomeIcon 
                                                            icon={"fa-solid fa-file"} 
                                                            className="text-(--secondary-color) group-hover:text-white transition-colors duration-250" 
                                                        />
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <div className="font-semibold text-gray-800 truncate">Preview File</div>
                                                        <div className="mt-1 text-xs text-gray-500">Click to view</div>
                                                    </div>
                                                    <FontAwesomeIcon 
                                                        icon={"fa-solid fa-chevron-right"} 
                                                        className="text-gray-400 group-hover:text-(--primary-color) group-hover:translate-x-1 transition-all duration-250" 
                                                    />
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
                        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                            <div className="relative flex flex-col w-11/12 max-w-4xl bg-white shadow-2xl rounded-2xl h-11/12">
                                {/* Header with close button */}
                                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                                    <h3 className="text-lg font-semibold text-(--secondary-color)">File Preview</h3>
                                    <button
                                        onClick={() => {
                                            URL.revokeObjectURL(fileUrl);
                                            setFileUrl("");
                                            setIsModelOpen(false);
                                        }}
                                        className="flex items-center justify-center w-10 h-10 text-(--secondary-color) transition-all duration-200 bg-(--accent-color) rounded-full cursor-pointer hover:bg-red-500 hover:text-white hover:scale-110"
                                    >
                                        <FontAwesomeIcon icon="fa-solid fa-xmark" size="lg" />
                                    </button>
                                </div>

                                {/* Content area */}
                                <div className="flex-1 overflow-hidden">
                                    {!fileLoading ? (
                                        fileUrl.match(/\.(jpeg|jpg|png|gif|webp|svg)$/i) ? (
                                            <div className="flex items-center justify-center w-full h-full p-6">
                                                <img
                                                    src={fileUrl}
                                                    alt="Preview"
                                                    className="object-contain max-w-full max-h-full rounded-lg shadow-md"
                                                />
                                            </div>
                                        ) : (
                                            <div className="w-full h-full">
                                                <iframe
                                                    src={fileUrl}
                                                    className="w-full h-full border-0"
                                                    title="Document Preview"
                                                    loading="lazy"
                                                />
                                            </div>
                                        )
                                    ) : (
                                        <div className="flex flex-col items-center justify-center h-full space-y-4">
                                            <div className="w-12 h-12 border-4 border-(--primary-color) border-t-transparent rounded-full animate-spin" style={{animationDuration: "0.8s"}}></div>
                                            <p className="text-gray-600">Loading preview...</p>
                                        </div>
                                    )}
                                </div>

                                {/* Footer with additional actions */}
                                <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 bg-gray-50 rounded-b-2xl">
                                    <span className="text-sm text-gray-500">
                                        {fileUrl.match(/\.(jpeg|jpg|png|gif|webp|svg)$/i) ? 'Image' : 'Document'} Preview
                                    </span>
                                    <div className="flex space-x-3">
                                        <button
                                            onClick={() => {
                                                const link = document.createElement('a');
                                                link.href = fileUrl;
                                                link.download = 'download';
                                                link.click();
                                            }}
                                            className="px-4 py-2 text-sm font-medium text-white bg-(--primary-color) rounded-sm hover:bg-(--accent-color) hover:text-(--secondary-color) duration-200 cursor-pointer"
                                        >
                                            Download
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </PageWrapper>
    );
};

export default ApplicationReview;