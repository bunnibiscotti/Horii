import { useState } from 'react';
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

    return (
        <>
            <div className='anime-cards'
                onMouseEnter={() => {
                    setIsHovered(true)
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
                    <div className='add-button'>
                        <button onClick={addToLibrary}>Add to Library</button>
                    </div>
                ): null}
            </div>
        </>
    )
}