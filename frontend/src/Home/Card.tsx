import { useState } from 'react';
import './Card.css'

interface CardProps {
    title: string;
    aImage: string;
    altImage: string;
    description: string;
}

export default function Card({ title, aImage, altImage, description }: CardProps ) {

    const [isHovered, setIsHovered] = useState<boolean>(false);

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
                        <button>Add to Library</button>
                    </div>
                ): null}
            </div>
        </>
    )
}