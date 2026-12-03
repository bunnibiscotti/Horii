import { useEffect, useState } from 'react';

export default function News() {
    const [message, setMessage] = useState('Loading...');

    useEffect(() => {
        fetch('http://localhost:5000/news')
            .then(res => res.text())
            .then(data => {
                console.log('Got from backend:', data);
                setMessage(data);
            })
            .catch(err => {
                console.error('Fetch failed:', err);
                setMessage('Could not reach the backend');
            });
    }, []);

    return <p>Yo Hello {message}</p>;
}