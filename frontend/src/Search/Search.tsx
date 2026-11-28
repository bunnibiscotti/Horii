import './Search.css'

export default function Search() {

    function searchAnime(formData: FormData) {
        const anime = formData.get("searchQuery")
        console.log(anime)
    }

    return (
        <>
            <div className='search-container'>
                <label htmlFor="searchQuery">
                    <h3>Explore Animes:</h3>
                </label>
                <section>
                    <form action={ searchAnime }  method='post'>
                        <input 
                            type="text" 
                            name="searchQuery" 
                            id="searchQuery" 
                            aria-label='Search Anime'
                            placeholder='Search Anime'
                        />
                    </form>
                </section>
            </div>
        </>
    )
}