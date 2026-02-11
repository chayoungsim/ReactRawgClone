import { useEffect, useState} from 'react';
import rawg from '../api/rawg';


const GenreList = ({onSelectGenre, selectedGenre}) => {

 const [genres, setGenres] = useState([])

 const fetchGeners = async () => {
    const res = await rawg.get("/genres")
    setGenres(res.data.results)
    //console.log(res.data.results)
 }

 useEffect(() => {
    fetchGeners()
 }, [])


  return (
    <div className="genre-list p-3">
        <h4 className="text-white mb-4">Genres</h4>
        <ul className="list-unstyled">
            {genres.map((genre) => (
                <li key={genre.id} className="mb-2">
                    <button
                        onClick={() => onSelectGenre(genre)}
                        className={`btn btn-link text-decoration-none p-0 text-start ${
                            selectedGenre?.id === genre.id ? 'text-white fw-bold' : 'text-secondary'
                        }`}
                    >
                        <img src={genre.image_background} 
                        style={{ width: '32px', height: '32px', objectFit: 'cover', borderRadius: '8px' }}
                        className="me-2" alt={genre.name}
                        />
                        {genre.name}
                    </button>
                </li>
            ))}
        </ul>
    </div>
  )
}

export default GenreList