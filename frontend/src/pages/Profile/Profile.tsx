import { useEffect, useState } from "react"
import axios from "axios"
import Card from "../../Home/Card";
import "./Profile.css"



export default function Profile() {

    interface LibraryAnime {
        mal_id: number;
        title: string;
        synopsis: string;
        image_url_jpg: string;
    }

    const [library, setLibrary] = useState<LibraryAnime[]>([]);

    useEffect(() => {
        const fetchLibrary = async () => {
            try {
                const response = await axios.get("http://localhost:5000/api/auth/library", { withCredentials:  true });

                setLibrary(response.data);
            } catch (err) {
                console.error("Could not fetch the library!");
            }
        }
        fetchLibrary();
    }, []) // might need the library.length when adjusting anime removals etc.

    console.log("Library Brabary:", library)

    return (
        <>

        <h3>Current Library:</h3>
            {
                library.map((anime) => {
                    return <Card 
                                key={anime.mal_id}
                                unique_id={anime.mal_id}
                                title={anime.title} 
                                aImage={anime.image_url_jpg} 
                                altImage={`${anime.title} Image`} 
                                description={anime.synopsis}       
                            />
                })
            }
        </>
    )
}