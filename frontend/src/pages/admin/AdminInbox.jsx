import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import PageWrapper from "../../comoponents/PageWrapper";
import PaginationSection from "../../comoponents/common/PaginationSection";
import { useEffect, useState } from "react";
import authRequestHandler from "../../helpers/authRequestHandler";

const AdminInbox = () => {
    const itemsPerPage = 15;
    const [currentPage, setCurrentPage] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [messages, setMessages] = useState([]);
    const [selectedMessage, setSelectedMessage] = useState(null);

    const offset = currentPage * itemsPerPage;
    const currentItems = messages.slice(offset, offset + itemsPerPage);

    const handlePageChange = ({ selected }) => {
        setCurrentPage(selected);
    };

    const formatDate = (isoDate) => {
        const date = new Date(isoDate);
        return date.toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });
    };

    const fetchMessages = async () => {
        try {
            setLoading(true);
            const res = await authRequestHandler.get("/contacts");
            setMessages(res.data.contacts || []);
        } catch (err) {
            console.error("Error fetching messages", err);
            setError("Failed to fetch messages");
        } finally {
            setLoading(false);
        }
    };

    const markAsRead = async (messageId) => {
        try {
            await authRequestHandler.patch(`/contact/${messageId}`, { read: true });
            setMessages(prev => prev.map(msg => 
                msg._id === messageId ? { ...msg, read: true } : msg
            ));
            if (selectedMessage && selectedMessage._id === messageId) {
                setSelectedMessage(prev => ({ ...prev, read: true }));
            }
        } catch (err) {
            console.error("Error marking message as read", err);
        }
    };

    const markAsReplied = async (messageId) => {
        try {
            await authRequestHandler.patch(`/contact/${messageId}`, { replied: true });
            setMessages(prev => prev.map(msg => 
                msg._id === messageId ? { ...msg, replied: true } : msg
            ));
            if (selectedMessage && selectedMessage._id === messageId) {
                setSelectedMessage(prev => ({ ...prev, replied: true }));
            }
        } catch (err) {
            console.error("Error marking message as replied", err);
        }
    };

    const markAsUnread = async (messageId) => {
        try {
            await authRequestHandler.patch(`/contact/${messageId}/unread`);
            setMessages(prev => prev.map(msg => 
                msg._id === messageId ? { ...msg, read: false } : msg
            ));
            if (selectedMessage && selectedMessage._id === messageId) {
                setSelectedMessage(prev => ({ ...prev, read: false }));
            }
        } catch (err) {
            console.error("Error marking message as unread", err);
        }
    };

    const markAsNotReplied = async (messageId) => {
        try {
            await authRequestHandler.patch(`/contact/${messageId}/not-replied`);
            setMessages(prev => prev.map(msg => 
                msg._id === messageId ? { ...msg, replied: false } : msg
            ));
            if (selectedMessage && selectedMessage._id === messageId) {
                setSelectedMessage(prev => ({ ...prev, replied: false }));
            }
        } catch (err) {
            console.error("Error marking message as not replied", err);
        }
    };

    const deleteMessage = async (messageId) => {
        if (!window.confirm("Are you sure you want to delete this message?")) return;
        
        try {
            await authRequestHandler.delete(`/contact/${messageId}`);
            setMessages(prev => prev.filter(msg => msg._id !== messageId));
            if (selectedMessage && selectedMessage._id === messageId) {
                setSelectedMessage(null);
            }
        } catch (err) {
            console.error("Error deleting message", err);
            alert("Failed to delete message");
        }
    };

    useEffect(() => {
        fetchMessages();
    }, []);

    return (
        <PageWrapper className={"h-full"}>
            <div className="overflow-y-auto min-h-[90%] max-h-100 min-w-full bg-white shadow-sm p-5 pt-0 rounded-md">
                {/* Header */}
                {/* <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center w-12 h-12 bg-(--accent-color) rounded-xl">
                            <FontAwesomeIcon icon="fa-solid fa-inbox" className="text-xl text-(--primary-color)" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-800">Contact Messages</h3>
                            <p className="mt-1 text-sm text-gray-600">Manage all incoming contact form submissions</p>
                        </div>
                    </div>
                    <button 
                        className="px-4 py-2 text-sm font-medium text-white bg-(--primary-color) rounded-lg hover:bg-(--secondary-color) cursor-pointer transition-colors flex items-center gap-2"
                        onClick={fetchMessages}
                    >
                        <FontAwesomeIcon icon="fa-solid fa-refresh" />
                        Refresh
                    </button>
                </div> */}

                <table className="w-full h-full max-h-full text-sm table-auto">
                    <thead className="sticky top-0 bg-white">
                        <tr className="text-xs border-b border-gray-200">
                            <th className="px-4 py-5 text-left">STATUS</th>
                            <th className="px-4 py-5 text-left">NAME</th>
                            <th className="px-4 py-5 text-left">EMAIL</th>
                            <th className="px-4 py-5 text-left">PHONE</th>
                            <th className="px-4 py-5 text-left">SUBJECT</th>
                            <th className="px-4 py-5 text-left">DATE</th>
                            <th className="px-4 py-2 text-center">ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? 
                            <tr>
                                <td colSpan="7" className="px-4 py-8 absolute top-[50%] left-[50%] translate-[-50%] text-center">
                                    <div className="flex flex-col items-center justify-center">
                                        <div className="w-8 h-8 border-4 border-(--primary-color) border-t-transparent rounded-full animate-spin mb-3"></div>
                                        <p className="text-gray-500">Loading messages...</p>
                                    </div>
                                </td>
                            </tr>
                        : null}
                        
                        {error ? 
                            <tr>
                                <td colSpan="7" className="px-4 py-8 absolute top-[50%] left-[50%] translate-[-50%] text-center">
                                    <div className="flex flex-col items-center justify-center">
                                        <FontAwesomeIcon icon="fa-solid fa-exclamation-triangle" className="mb-3 text-3xl text-red-400" />
                                        <p className="mb-1 text-gray-500">{error}</p>
                                        <button 
                                            className="px-4 py-2 text-sm text-(--primary-color) hover:underline"
                                            onClick={fetchMessages}
                                        >
                                            Try Again
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        : null}
                        
                        {!loading && !error && messages.length === 0 ?
                            <tr>
                                <td colSpan="7" className="px-4 py-8 absolute top-[50%] left-[50%] translate-[-50%] text-center">
                                    <FontAwesomeIcon icon="fa-solid fa-inbox" className="mb-3 text-3xl text-gray-400" />
                                    <p className="mb-1 text-gray-500">No messages found</p>
                                    <p className="text-sm text-gray-400">
                                        No contact form submissions yet.
                                    </p>
                                </td>
                            </tr>
                        :
                        currentItems.map((message) => (
                            <tr 
                                key={message._id} 
                                className={`border-b border-gray-200 cursor-pointer transition-colors duration-200 ${
                                    message.read ? "bg-white" : "bg-(--accent-color)"
                                } hover:bg-(--accent-color)`}
                                onClick={() => {
                                    setSelectedMessage(message);
                                    if (!message.read) {
                                        markAsRead(message._id);
                                    }
                                }}
                            >
                                <td className="px-4 py-4">
                                    <div className="flex flex-col gap-1">
                                        <div className="flex items-center gap-2">
                                            {!message.read && (
                                                <div className="w-2 h-2 bg-(--primary-color) rounded-full"></div>
                                            )}
                                            <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                                                message.read 
                                                    ? "bg-gray-100 text-gray-600" 
                                                    : "bg-blue-100 text-(--primary-color)"
                                            }`}>
                                                {message.read ? "Read" : "New"}
                                            </span>
                                        </div>
                                        {message.replied && (
                                            <span className="px-3 py-1 text-xs font-medium text-green-600 bg-green-100 rounded-full w-fit">
                                                Replied
                                            </span>
                                        )}
                                    </div>
                                </td>
                                <td className="px-4 py-4">
                                    <div>
                                        <p className="text-(--secondary-color) font-semibold">{message.name}</p>
                                    </div>
                                </td>
                                <td className="px-4 py-4">
                                    <p className="text-gray-600">{message.email}</p>
                                </td>
                                <td className="px-4 py-4">
                                    <p className="text-gray-600">{message.phone || "N/A"}</p>
                                </td>
                                <td className="px-4 py-4">
                                    <p className="max-w-xs font-medium text-gray-800 truncate">{message.subject}</p>
                                </td>
                                <td className="px-4 py-4">
                                    <p className="text-sm text-gray-600">{formatDate(message.createdAt)}</p>
                                </td>
                                <td className="px-4 py-4">
                                    <div className="flex items-center justify-center gap-2">
                                        {/* <button 
                                            className="p-2 text-(--primary-color) cursor-pointer transition-colors duration-200 rounded-lg hover:bg-blue-50"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setSelectedMessage(message);
                                                if (!message.read) {
                                                    markAsRead(message._id);
                                                }
                                            }}
                                            title="View Message"
                                        >
                                            <FontAwesomeIcon icon="fa-solid fa-eye" />
                                        </button> */}
                                        <button 
                                            className={`p-2 rounded-lg transition-colors text-lg duration-200 cursor-pointer ${
                                                message.replied 
                                                    ? "text-green-600 hover:bg-green-50" 
                                                    : "text-(--primary-color) hover:bg-gray-50"
                                            }`}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                markAsReplied(message._id);
                                            }}
                                            title={message.replied ? "Mark as Not Replied" : "Mark as Replied"}
                                        >
                                            <FontAwesomeIcon icon={message.replied ? "fa-solid fa-check" : "fa-regular fa-envelope"} />
                                        </button>
                                        <button 
                                            className="p-2 text-red-600 transition-colors duration-200 rounded-lg cursor-pointer hover:bg-red-50"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                deleteMessage(message._id);
                                            }}
                                            title="Delete Message"
                                        >
                                            <FontAwesomeIcon icon="fa-solid fa-trash" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {messages.length > 0 && (
                <PaginationSection
                    pageCount={Math.ceil(messages.length / itemsPerPage)}
                    onPageChange={handlePageChange}
                    forcePage={currentPage}
                />
            )}

            {/* Message Detail Modal */}
            {selectedMessage && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="w-full max-w-2xl bg-white border border-gray-200 shadow-2xl rounded-2xl">
                        {/* Header */}
                        <div className="px-8 py-6 border-b border-gray-200">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center justify-center w-12 h-12 bg-(--accent-color) rounded-xl">
                                        <FontAwesomeIcon icon="fa-solid fa-envelope" className="text-xl text-(--primary-color)" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800">Message Details</h3>
                                        <p className="mt-1 text-sm text-gray-600">Complete message information</p>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => setSelectedMessage(null)}
                                    className="p-2 text-gray-400 transition-colors duration-200 cursor-pointer hover:text-gray-600"
                                >
                                    <FontAwesomeIcon icon="fa-solid fa-xmark" className="text-lg" />
                                </button>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="px-8 py-6 max-h-[60vh] overflow-y-auto">
                            <div className="space-y-8">
                                {/* Message Subject & Content */}
                                <div>
                                    <h4 className="mb-2 text-lg font-semibold text-gray-800">{selectedMessage.subject}</h4>
                                    <p className="leading-relaxed text-gray-600 whitespace-pre-wrap">{selectedMessage.message}</p>
                                </div>

                                {/* Message Details Grid */}
                                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                    {/* Status */}
                                    <div>
                                        <label className="block mb-1 text-sm font-medium text-gray-700">Status</label>
                                        <div className="flex justify-start">
                                            <div className="flex items-center gap-2">
                                                {!selectedMessage.read && (
                                                    <div className="w-2 h-2 bg-(--primary-color) rounded-full"></div>
                                                )}
                                                <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                                                    selectedMessage.read 
                                                        ? "bg-gray-100 text-gray-600" 
                                                        : "bg-(--accent-color) text-(--primary-color)"
                                                }`}>
                                                    {selectedMessage.read ? "Read" : "New"}
                                                </span>
                                                {selectedMessage.replied && (
                                                    <span className="px-2 py-1 text-xs font-medium text-green-600 bg-green-100 rounded-full">
                                                        Replied
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Sender Name */}
                                    <div>
                                        <label className="block mb-1 text-sm font-medium text-gray-700">Sender Name</label>
                                        <div className="flex items-center gap-2">
                                            <FontAwesomeIcon icon="fa-solid fa-user" className="text-sm text-gray-400" />
                                            <span className="text-sm text-gray-600">{selectedMessage.name}</span>
                                        </div>
                                    </div>

                                    {/* Email */}
                                    <div>
                                        <label className="block mb-1 text-sm font-medium text-gray-700">Email Address</label>
                                        <div className="flex items-center gap-2">
                                            <FontAwesomeIcon icon="fa-solid fa-envelope" className="text-sm text-gray-400" />
                                            <span className="text-sm text-gray-600">{selectedMessage.email}</span>
                                        </div>
                                    </div>

                                    {/* Phone */}
                                    <div>
                                        <label className="block mb-1 text-sm font-medium text-gray-700">Phone Number</label>
                                        <div className="flex items-center gap-2">
                                            <FontAwesomeIcon icon="fa-solid fa-phone" className="text-sm text-gray-400" />
                                            <span className="text-sm text-gray-600">{selectedMessage.phone || "Not provided"}</span>
                                        </div>
                                    </div>

                                    {/* Created Date */}
                                    <div>
                                        <label className="block mb-1 text-sm font-medium text-gray-700">Received</label>
                                        <div className="flex items-center gap-2">
                                            <FontAwesomeIcon icon="fa-regular fa-calendar-plus" className="text-sm text-gray-400" />
                                            <span className="text-sm text-gray-600">{formatDate(selectedMessage.createdAt)}</span>
                                        </div>
                                    </div>

                                    {/* Last Updated */}
                                    <div>
                                        <label className="block mb-1 text-sm font-medium text-gray-700">Last Updated</label>
                                        <div className="flex items-center gap-2">
                                            <FontAwesomeIcon icon="fa-regular fa-calendar-check" className="text-sm text-gray-400" />
                                            <span className="text-sm text-gray-600">{formatDate(selectedMessage.updatedAt)}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Quick Actions */}
                                <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                                    <label className="block mb-2 text-sm font-medium text-gray-700">Quick Actions</label>
                                    <div className="flex flex-wrap gap-2">
                                        {!selectedMessage.read && (
                                            <button 
                                                className="px-3 py-1 text-xs font-medium text-(--primary-color) transition-colors duration-200 bg-blue-100 rounded-full hover:bg-blue-200"
                                                onClick={() => markAsRead(selectedMessage._id)}
                                            >
                                                Mark as Read
                                            </button>
                                        )}
                                        {selectedMessage.read && (
                                            <button 
                                                className="px-3 py-1 text-xs font-medium text-gray-600 transition-colors duration-200 bg-gray-100 rounded-full hover:bg-gray-200"
                                                onClick={() => markAsUnread(selectedMessage._id)}
                                            >
                                                Mark as Unread
                                            </button>
                                        )}
                                        {!selectedMessage.replied && (
                                            <button 
                                                className="px-3 py-1 text-xs font-medium text-green-600 transition-colors duration-200 bg-green-100 rounded-full hover:bg-green-200"
                                                onClick={() => markAsReplied(selectedMessage._id)}
                                            >
                                                Mark as Replied
                                            </button>
                                        )}
                                        {selectedMessage.replied && (
                                            <button 
                                                className="px-3 py-1 text-xs font-medium text-orange-600 transition-colors duration-200 bg-orange-100 rounded-full hover:bg-orange-200"
                                                onClick={() => markAsNotReplied(selectedMessage._id)}
                                            >
                                                Mark as Not Replied
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-3 px-8 py-6 border-t border-gray-200 bg-gray-50 rounded-b-xl">
                            <button 
                                className="flex-1 px-4 py-3 text-sm font-medium text-gray-700 transition-colors bg-white border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50"
                                onClick={() => setSelectedMessage(null)}
                            >
                                Close
                            </button>
                            <button 
                                className="flex-1 px-4 py-3 text-sm font-medium text-white transition-colors bg-red-600 rounded-lg cursor-pointer hover:bg-red-700"
                                onClick={() => {
                                    if (window.confirm("Are you sure you want to delete this message?")) {
                                        deleteMessage(selectedMessage._id);
                                        setSelectedMessage(null);
                                    }
                                }}
                            >
                                Delete Message
                            </button>
                            <button 
                                className="flex-1 px-4 py-3 text-sm font-medium text-white bg-(--primary-color) rounded-lg hover:bg-(--secondary-color) cursor-pointer transition-colors"
                                onClick={() => {
                                    window.location.href = `mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject}`;
                                    if (!selectedMessage.replied) {
                                        markAsReplied(selectedMessage._id);
                                    }
                                }}
                            >
                                Reply via Email
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </PageWrapper>
    )
};

export default AdminInbox;