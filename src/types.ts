export interface Movie {
	imdbID: string;
	Title: string;
	Year: string;
	Poster: string;
	loading?: boolean;
}

export interface WatchedMovie extends Movie {
	runtime: number;
	imdbRating: number;
	userRating: number;
}
