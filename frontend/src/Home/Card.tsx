import { useEffect, useState } from 'react';
import './Card.css'
import axios from 'axios';

interface CardProps {
    unique_id: number;
    title: string;
    aImage: string;
    altImage: string;
    description: string;
}

export default function Card({ unique_id, title, aImage, altImage, description }: CardProps ) {

    const [isHovered, setIsHovered] = useState<boolean>(false);
    const [hasMalId, setHasMalId] = useState<boolean>(false);
    const [libraryMalId, setLibraryMalId] = useState<any>([]);
    
    useEffect(() => {
        const getMalId = async () => {
            try {
                const response = await axios.get("http://localhost:5000/api/auth/library", { withCredentials: true});
        
                setLibraryMalId(response.data);
            } catch (err) {
                console.error(err)
            }
        }
        getMalId()
    }, [])

    
    const addToLibrary = async () => {
        try {
            await axios.post("http://localhost:5000/api/auth/library", {
                mal_id: unique_id,
                title: title,
                synopsis: description,
                image_url_jpg: aImage
            }, {
                withCredentials: true
            })
            console.log(`Sending ${unique_id}`)
        } catch (err) {
            console.error(err)
        }
    }

    const removeFromLibrary = async () => {
        try {
            await axios.delete(`http://localhost:5000/api/auth/library/${unique_id}`)
                .then(() => {
                    console.log(`Successfully removed: ${unique_id}`);
                });
        } catch (err) {
            console.error("Unable to delete,", err);
        }
    }


    return (
        <>
            <div className='anime-cards'
                onMouseEnter={() => {
                    setIsHovered(true)
                    setHasMalId(JSON.stringify(libraryMalId).includes(`${unique_id}`))
                }}
                onMouseLeave={() => {
                    setIsHovered(false)
                }}
            >
                <img src={ aImage } alt={ altImage } />
                { isHovered ? (
                    <div className='modal-container'>
                        <h3>{ title }</h3>
                        <p>{ description} </p>
                    </div>
                ): null}
                { isHovered ? (
                    !hasMalId ? (
                        <div className='add-button'>
                            <button onClick={addToLibrary}>Add to Library</button>
                        </div>
                    ) : (
                        <div className='remove-button'>
                            <button onClick={removeFromLibrary}>Remove from Library</button>
                        </div>                      
                    )
                ): null}
            </div>
        </>
    )
}