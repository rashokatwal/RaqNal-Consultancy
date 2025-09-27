import { useState, useEffect } from 'react';
import authRequestHandler from '../../helpers/authRequestHandler';

const ThumbnailImage = ({ filename, applicantId }) => {
    const [imageUrl, setImageUrl] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    const fetchFile = async (fileName, id) => {
        try {
            const res = await authRequestHandler.get(`/files/${id}/${fileName}`, {
                responseType: "blob",
            });
            console.log(res.data);
            return(URL.createObjectURL(res.data));
        } catch (err) {
            console.error("Failed to fetch file", err);
        }
    }

    useEffect(() => {
        const loadImage = async () => {
        if (!filename) {
            setLoading(false);
            return;
        }

        try {
            const url = await fetchFile(filename, applicantId);
            setImageUrl(url);
        } catch (err) {
            console.error('Error loading thumbnail:', err);
            setError(true);
        } finally {
            setLoading(false);
        }
        };

        loadImage();
    }, [filename, applicantId]);

    if (loading) {
        return (
        <div 
            className="w-[35px] h-[35px] bg-gray-200 animate-pulse rounded-md"
            style={{ width: 35, height: 35 }}
        />
        );
    }

    if (error || !imageUrl) {
        return (
        <div 
            className="w-[35px] h-[35px] bg-gray-300 flex items-center justify-center rounded-md"
            style={{ width: 35, height: 35 }}
        >
            <span className="text-xs">❌</span>
        </div>
        );
    }

    return (
        <img 
            src={imageUrl} 
            width={35} 
            height={35} 
            className="rounded-full"
            alt="Applicant thumbnail"
            onError={() => setError(true)}
        />
    );
};

export default ThumbnailImage;