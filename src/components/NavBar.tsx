import React from 'react';

const Logo = () => {
	return (
		<div className='nav__logo'>
			<img src='/img/popcorn.png' alt='pocorn' className='nav__logo-img' />
			<p>Movie search API</p>
		</div>
	);
};

interface SearchInpunProps {
	query: string;
	onChangeQuery: (value: string) => void;
}

const SearchInput = ({ query, onChangeQuery }: SearchInpunProps) => {
	return (
		<input
			type='text'
			id='query'
			value={query}
			onChange={(e) => onChangeQuery(e.target.value)}
			placeholder='Search movies...'
			className='nav__input'
		/>
	);
};

const FoundElements = ({ result }: { result: number }) => {
	return (
		<div>
			<span>Found {result} results</span>
		</div>
	);
};

interface NavBarProps {
	numResult: number;
	query: string;
	onChangeQuery: (value: string) => void; // Проверьте написание!
}

const NavBar = ({ numResult, query, onChangeQuery }: NavBarProps) => {
	return (
		<nav className='nav'>
			<Logo />
			<SearchInput query={query} onChangeQuery={onChangeQuery} />
			<FoundElements result={numResult} />
		</nav>
	);
};

export default NavBar;
