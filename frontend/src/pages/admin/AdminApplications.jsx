import PageWrapper from "../../comoponents/PageWrapper";

const AdminApplications = () => {
    return (
        <PageWrapper>
            <div className="flex flex-col items-center justify-center h-screen">
                <h1 className="text-2xl font-bold mb-4">Admin Applications</h1>
                <p className="text-gray-600">This is the admin applications page.</p>
                <p className="text-gray-600">You can manage applications here.</p>
            </div>
        </PageWrapper>
    )
}

export default AdminApplications;