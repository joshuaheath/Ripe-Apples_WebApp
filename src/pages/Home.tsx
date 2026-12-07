import {useEffect, useState} from 'react';
import { Link } from 'react-router'

type Genre = {
  id: number;
  title: string;
}

type AudienceRating = {
  id: number;
  title: string;
}

type Movie = {
  id: number;
  genre: Genre;
  audienceRating: AudienceRating;
  title: string;
  runtimeMin: number;
  synopsis: string;
  imageUrl: string;
  releaseDate: string;
}

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);

  //fetch the movies from the API when the component mounts
  useEffect(() => {
    fetch('https://localhost:7190/api/Movie')
      .then(response => response.json())
      .then(data => setMovies(data))
      .catch(error => console.error('Error fetching movies:', error));
    }, []);
    
    return (
      <div>
      {/* // Title and border line */}

      <h1 className="text-3xl font-bold text-title font-display">🍎 Ripe Apples Home</h1>
      <hr className="my-4 border-gray-300" />
      <ul>
        {movies.map(movie => (

          // Display the movie details in a list item
          <li key={movie.id} className="border-gray-300 p-4 mb-4 rounded-lg shadow-md bg-light">

            {/* // Make the entire movie card a link to the movie detail page with the movie id as a parameter */}
            <Link to={`/movie-details/${movie.id}`}>

              {/* Display the movie details in a list item with the title, description, genre, audience rating, runtime, and image */}
              <h2 className="text-xl font-bold font-display">{movie.title}</h2>
              <p className="text-gray-600 font-display">Description: {movie.synopsis}</p>
              <p className="text-gray-600 font-display">Genre: {movie.genre.title}</p>
              <p className="text-gray-600 font-display">Audience Rating: {movie.audienceRating.title}</p>
              <p className="text-gray-600 font-display">Runtime: {movie.runtimeMin} minutes</p>

              {/* //Display the movie image with rounded corners and a fixed width of 48 pixels, maintaining the aspect ratio */}
              <img 
                src={movie.imageUrl} 
                alt={movie.title}
                className="w-48 h-auto rounded-md"
                />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}