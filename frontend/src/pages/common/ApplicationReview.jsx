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
                        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                            <div className="w-full max-w-4xl bg-white border border-gray-200 shadow-2xl rounded-2xl flex flex-col max-h-[90vh]">
                                {/* Header */}
                                <div className="flex-shrink-0 px-8 py-6 border-b border-gray-200">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className="flex items-center justify-center w-12 h-12 bg-(--accent-color) rounded-xl">
                                                <FontAwesomeIcon icon="fa-solid fa-file" className="text-xl text-(--primary-color)" />
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-bold text-gray-800">File Preview</h3>
                                                <p className="mt-1 text-sm text-gray-600">
                                                    {fileUrl.match(/\.(jpeg|jpg|png|gif|webp|svg)$/i) ? 'Image' : 'Document'} preview
                                                </p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => {
                                                URL.revokeObjectURL(fileUrl);
                                                setFileUrl("");
                                                setIsModelOpen(false);
                                            }}
                                            className="p-2 text-gray-400 transition-colors duration-200 cursor-pointer hover:text-gray-600"
                                        >
                                            <FontAwesomeIcon icon="fa-solid fa-xmark" className="text-lg" />
                                        </button>
                                    </div>
                                </div>

                                {/* Content - No scrolling for images */}
                                <div className="flex items-center justify-center flex-1 min-h-0 p-8">
                                    {!fileLoading ? (
                                        fileUrl.match(/\.(jpeg|jpg|png|gif|webp|svg)$/i) ? (
                                            <div className="flex items-center justify-center w-full h-full">
                                                <img
                                                    src={fileUrl}
                                                    alt="Preview"
                                                    className="object-contain max-w-full max-h-full rounded-lg"
                                                />
                                            </div>
                                        ) : (
                                            <div className="w-full h-full min-h-[400px]">
                                                <iframe
                                                    src={fileUrl}
                                                    className="w-full h-full min-h-[400px] border-0 rounded-lg"
                                                    title="Document Preview"
                                                    loading="lazy"
                                                />
                                            </div>
                                        )
                                    ) : (
                                        <div className="flex flex-col items-center justify-center space-y-4">
                                            <div className="w-12 h-12 border-4 border-(--primary-color) border-t-transparent rounded-full animate-spin"></div>
                                            <p className="text-gray-600">Loading preview...</p>
                                        </div>
                                    )}
                                </div>

                                {/* Actions */}
                                <div className="flex flex-shrink-0 gap-3 px-8 py-6 border-t border-gray-200 bg-gray-50 rounded-b-xl">
                                    <button
                                        className="flex-1 px-4 py-3 text-sm font-medium text-gray-700 transition-colors bg-white border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50"
                                        onClick={() => {
                                            URL.revokeObjectURL(fileUrl);
                                            setFileUrl("");
                                            setIsModelOpen(false);
                                        }}
                                    >
                                        Close
                                    </button>
                                    <button
                                        onClick={() => {
                                            const link = document.createElement('a');
                                            link.href = fileUrl;
                                            link.download = 'download';
                                            link.click();
                                        }}
                                        className="flex-1 px-4 py-3 text-sm font-medium text-white bg-(--primary-color) rounded-lg hover:bg-(--secondary-color) cursor-pointer transition-colors"
                                    >
                                        Download File
                                    </button>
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