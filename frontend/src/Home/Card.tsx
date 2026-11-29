import './Card.css'

interface CardProps {
    title: string;
}

export default function Card({ title }: CardProps ) {

    return (
        <>
            <div className='topAnime'>
                <p>{ title }</p>
            </div>
        </>
    )
}