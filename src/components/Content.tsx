import { useState } from 'react';
import type { Movie, WatchedMovie } from '../types.ts';
/* interface ChildProps {
	status: boolean;
	onChangeShow: Dispatch<SetStateAction<boolean>>;
} */

interface BoxProps {
	children: React.ReactNode;
	error?: string;
}

const ErrorMessage = ({ message }: { message: string }) => {
	return (
		<p className='error'>
			<span>🛑 {message}</span>
		</p>
	);
};

const Loader = () => {
	return (
		<>
			<img className='loading' src='/img/loading.gif' alt='img' />
		</>
	);
};

const handleImgError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
	e.currentTarget.src =
		'https://upload.wikimedia.org/wikipedia/commons/6/65/No-Image-Placeholder.svg';
};

const Box = ({ children }: BoxProps) => {
	const [isShow, seIsShow] = useState<boolean>(true);

	const handleShow = () => {
		seIsShow(!isShow);
	};

	return (
		<div className='box'>
			<div className='box__header'>
				<button
					type='button'
					title='close box'
					className='box__toggle'
					onClick={handleShow}
				>
					{isShow ? '-' : '+'}
				</button>
			</div>

			{isShow && children}
		</div>
	);
};

const MovieList = ({
	movies,
	loading,
	error,
}: {
	movies: Movie[];
	loading: boolean;
	error: string;
}) => {
	return (
		<ul className='movie-list'>
			{loading && <Loader />}

			{!loading &&
				!error &&
				movies.map((movie) => (
					<li className='movie-Item' key={movie.imdbID}>
						<div>
							<img
								src={movie.Poster}
								alt={movie.Poster}
								onError={handleImgError}
							/>
						</div>

						<div className='movie-description'>
							<h3>{movie.Title}</h3>
							<p>{movie.Year}</p>
						</div>
					</li>
				))}

			{error && <ErrorMessage message={error} />}
		</ul>
	);
};

const WatchedSummary = ({ watched }: { watched: WatchedMovie[] }) => {
	const watchedMovies = watched.length;
	const averageStars = Number(
		watched.reduce((acc, curr) => acc + curr.imdbRating, 0) / 2,
	);
	return (
		<div className='watched-summary'>
			<h1>Movies you watched</h1>
			<div className='watched-info'>
				<span>🎫{watchedMovies} movies</span>
				<span>⭐{averageStars} </span>
				<span>⭐10 </span>
				<span>⌛ 101.5 </span>
			</div>
		</div>
	);
};

const WatchedList = ({ watched }: { watched: WatchedMovie[] }) => {
	return (
		<ul className='watched-list'>
			{watched.map((movie) => {
				return (
					<li key={movie.imdbID} className='watched-item'>
						<img
							src={movie.Poster}
							alt={movie.Poster}
							className='movie-avatar'
						/>
						<div className='movie-description'>
							<h3>{movie.Title}</h3>
						</div>
						<div className='subs'>
							<p className='movie-rating'>⭐{movie.imdbRating}</p>
							<div className='movie-star'>⭐ 10</div>
							<div className='movie-duration'>⌛ {movie.runtime}</div>
							<button type='button' className='btn-delete'>
								X
							</button>
						</div>
					</li>
				);
			})}
		</ul>
	);
};

interface ContentProps {
	tempMovieData: Movie[];
	tempWatchedData: WatchedMovie[];
	loading: boolean;
	error: string;
}

const Content = ({
	tempMovieData,
	tempWatchedData,
	loading,
	error,
}: ContentProps) => {
	return (
		<section className='content'>
			<Box>
				<MovieList movies={tempMovieData} loading={loading} error={error} />
			</Box>
			<Box>
				<WatchedSummary watched={tempWatchedData} />
				<WatchedList watched={tempWatchedData} />
			</Box>
		</section>
	);
};

export default Content;
