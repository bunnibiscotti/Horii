import { useEffect, useState } from "react"
import axios from "axios"
import Card from "../../Home/Card";



export default function Profile() {

    interface LibraryAnime {
        mal_id: number;
    }

    interface Anime {
        mal_id: number;
        title: string;
        images: {
            jpg: {
                image_url: string;
            };
            webp: {
                image_url: string;
            };
        };
        synopsis: string;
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
            {/* {
                library.map((anime) => {
                    <Card 
                        key={anime.mal_id}
                        unique_id={anime.mal_id}
                        title={anime.title} 
                        aImage={anime.images.jpg.image_url} 
                        altImage={`${anime.title} Image`} 
                        description={anime.synopsis}       
                    />
                })
            } */}
        </>
    )
}