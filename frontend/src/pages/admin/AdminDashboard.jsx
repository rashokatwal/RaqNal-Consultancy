import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import PageWrapper from "../../comoponents/PageWrapper"

const AdminDashboard = () => {
    return (
        <PageWrapper className="w-full">
            <div className="min-w-100 h-screen px-10 py-5">
                <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
                <div className="flex w-full gap-6">
                    <div className="w-full flex items-center gap-5 px-5 py-5 rounded-lg shadow-md">
                        <div>
                            <FontAwesomeIcon icon="fa-solid fa-file-lines" size="lg" className="p-5 bg-(--accent-color) w-5 h-5 rounded-full text-(--primary-color)" />
                        </div>
                        <div>
                            <h4 className="text-lg font-bold text-(--secondary-color)">2000</h4>
                            <p className="text-gray-500 text-sm whitespace-nowrap">Total Applications</p>
                        </div>
                    </div>
                    <div className="w-full flex items-center gap-5 px-5 py-5 rounded-lg shadow-md">
                        <div>
                            <FontAwesomeIcon icon="fa-solid fa-check" size="lg" className="p-5 bg-(--accent-color) w-5 h-5 rounded-full text-(--primary-color)" />
                        </div>
                        <div>
                            <h4 className="text-lg font-bold text-(--secondary-color)">300</h4>
                            <p className="text-gray-500 text-sm whitespace-nowrap">Applications approved</p>
                        </div>
                    </div>
                    <div className="w-full flex items-center gap-5 px-5 py-5 rounded-lg shadow-md">
                        <div>
                            <FontAwesomeIcon icon="fa-solid fa-users" size="lg" className="p-5 bg-(--accent-color) w-5 h-5 rounded-full text-(--primary-color)" />
                        </div>
                        <div>
                            <h4 className="text-lg font-bold text-(--secondary-color)">5</h4>
                            <p className="text-gray-500 text-sm whitespace-nowrap">Total Agents</p>
                        </div>
                    </div>
                    <div className="w-full flex items-center gap-5 px-5 py-5 rounded-lg shadow-md">
                        <div>
                            <FontAwesomeIcon icon="fa-solid fa-graduation-cap" size="lg" className="p-5 bg-(--accent-color) w-5 h-5 rounded-full text-(--primary-color)" />
                        </div>
                        <div>
                            <h4 className="text-lg font-bold text-(--secondary-color)">12</h4>
                            <p className="text-gray-500 text-sm whitespace-nowrap">Total Colleges</p>
                        </div>
                    </div>
                </div>
            </div>
        </PageWrapper>
    )
}

export default AdminDashboard;