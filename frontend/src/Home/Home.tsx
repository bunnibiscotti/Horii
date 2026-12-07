import { useEffect, useState } from "react"
import Card from "./Card";
import Search from "../Search/Search"
import "./Home.css"

export default function Home() {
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
        }
        synopsis: string;
    }

    const [topAnime, setTopAnime] = useState<Anime[]>([]);
    const [upcomingAnime, setUpcomingAnime] = useState<Anime[]>([]);


    useEffect(() => {
        const fetchTopAnime = async () => {
            try {
                const response = await fetch("https://api.tenrai.org/v1/top/anime");

                if (!response.ok) {
                    throw new Error("Failed to fetch anime.");
                }
                const jRespond = await response.json();
                setTopAnime(jRespond.data);
            } catch (err) {
                console.log(`${err} in fetching the response!`);
            } finally {
                console.log(`fetchTopAnime Completed.`)
            }
        }
        fetchTopAnime();
    }, [])


    useEffect(() => {
        const fetchUpcomingAnime = async () => {
            try {
                const response = await fetch("https://api.tenrai.org/v1/seasons/upcoming")

                if (!response.ok) {
                    throw new Error("Failed to fetch upcoming animes.")
                }
                const jRespond = await response.json();
                setUpcomingAnime(jRespond.data);
            } catch (err) {
                console.log(`${err} in fetching the response.`)
            } finally {
                console.log("Upcoming Anime fetching completed.")
            }
        }
        fetchUpcomingAnime();
    }, [])

    console.log(topAnime)


    return (
        <>
            <section>
                <Search />
                <br />
            </section>
            <h3>Top Animes:</h3>
            <section className="topAnime">
                    {topAnime.map((anime) => {
                        return <Card
                                    key={anime.mal_id} 
                                    unique_id={anime.mal_id}
                                    title={anime.title} 
                                    aImage={anime.images.jpg.image_url} 
                                    altImage={`${anime.title} Image`} 
                                    description={anime.synopsis}
                                />
                    })}
            </section>
            <br />
            <h3>Upcoming Anime:</h3>
            <section className="upcomingAnime">
                    {upcomingAnime.map((anime) => {
                        return <Card 
                                    key={anime.mal_id}
                                    unique_id={anime.mal_id}
                                    title={anime.title}
                                    aImage={anime.images.jpg.image_url}
                                    altImage={`${anime.title} Image`}
                                    description={anime.synopsis}
                                />
                    })}
            </section>
            <br />
        </>
    )
}
