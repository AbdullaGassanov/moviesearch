import Content from './Content';
import NavBar from './NavBar';
import type { Movie, WatchedMovie } from '../types.ts';
import { useState, React, useEffect } from 'react';

const tempMovieData: Movie[] = [
	{
		imdbID: 'tt1375666',
		Title: 'Inception',
		Year: '2010',
		Poster:
			'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg',
	},
	{
		imdbID: 'tt0133093',
		Title: 'The Matrix',
		Year: '1999',
		Poster:
			'https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg',
	},
	{
		imdbID: 'tt6751668',
		Title: 'Parasite',
		Year: '2019',
		Poster:
			'https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_SX300.jpg',
	},
];

const tempWatchedData: WatchedMovie[] = [
	{
		imdbID: 'tt1375666',
		Title: 'Inception',
		Year: '2010',
		Poster:
			'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg',
		runtime: 148,
		imdbRating: 8.8,
		userRating: 10,
	},
	{
		imdbID: 'tt0088763',
		Title: 'Back to the Future',
		Year: '1985',
		Poster:
			'https://m.media-amazon.com/images/M/MV5BZmU0M2Y1OGUtZjIxNi00ZjBkLTg1MjgtOWIyNThiZWIwYjRiXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg',
		runtime: 116,
		imdbRating: 8.5,
		userRating: 9,
	},
];

const MovieApp = () => {
	const [movies, setMovies] = useState<Movie[]>([]);
	const [watched, setWatched] = useState<WatchedMovie[]>(tempWatchedData);
	const [loading, setLoading] = useState<boolean>(false);
	const [error, setError] = useState<string>('');
	const [title, setTitle] = useState('');

	const [query, setQuery] = useState('');

	useEffect(() => {
		console.log('During render');
	}, [query]);

	useEffect(() => {
		const FetchMovies = async () => {
			try {
				setLoading(true);
				setError('');

				const res = await fetch(
					`http://www.omdbapi.com/?i=tt3896198&apikey=8aca24e6&s=${query}`,
				);

				if (!res.ok)
					throw new Error('Something went wrong with fetching movies');

				const data = await res.json();

				console.log(data);

				if (data.Response === 'False')
					throw new Error(`Coudn't find movie ${query}`);

				setMovies(data.Search);
				setLoading(false);
				setTitle(query);
				document.title = title;
			} catch (error: unknown) {
				console.log('Error', error);
				if (error instanceof Error) {
					setError(error.message);
				}
			} finally {
				setLoading(false);
			}
		};

		FetchMovies();

		return () => console.log('CleanUp');
	}, [query, title]);

	return (
		<div className='main'>
			<NavBar
				numResult={movies?.length || 0}
				query={query}
				onChangeQuery={setQuery}
			/>

			{movies && (
				<Content
					tempMovieData={movies}
					tempWatchedData={watched}
					loading={loading}
					error={error}
				/>
			)}

			{!movies && (
				<Content
					tempMovieData={[]}
					tempWatchedData={watched}
					loading={loading}
					error={error}
				/>
			)}
		</div>
	);
};

export default MovieApp;

/* http://www.omdbapi.com/?i=tt3896198&apikey=8aca24e6 */
