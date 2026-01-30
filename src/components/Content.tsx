import { useState } from 'react';

/* interface ChildProps {
	status: boolean;
	onChangeShow: Dispatch<SetStateAction<boolean>>;
} */

type Movie = {
	imdbID: string;
	Title: string;
	Year: string;
	Poster: string;
};

interface WatchedMovie extends Movie {
	runtime: number;
	imdbRating: number;
	userRating: number;
}

interface BoxProps {
	children: React.ReactNode;
}

const Box = ({ children }: BoxProps) => {
	const [isShow, seIsShow] = useState<boolean>(false);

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
					{isShow ? '+' : '-'}
				</button>
			</div>

			{isShow && children}
		</div>
	);
};

{
	/* <div className='box__content'>
					<div className='box__list'></div>
				</div> */
}

const MovieList = ({ movies }: { movies: Movie[] }) => {
	return (
		<ul className='movie-list'>
			{movies.map((movie) => {
				return (
					<li className='movie-Item' key={movie.imdbID}>
						<div>
							<img src={movie.Poster} alt={movie.Poster} />
						</div>

						<div className='movie-description'>
							<h3>{movie.Title}</h3>
							<p>{movie.Year}</p>
						</div>
					</li>
				);
			})}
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
}

const Content = ({ tempMovieData, tempWatchedData }: ContentProps) => {
	return (
		<section className='content'>
			<Box>
				<MovieList movies={tempMovieData} />
			</Box>
			<Box>
				<WatchedSummary watched={tempWatchedData} />
				<WatchedList watched={tempWatchedData} />
			</Box>
		</section>
	);
};

export default Content;
