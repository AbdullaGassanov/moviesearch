const Logo = () => {
	return (
		<div className='nav__logo'>
			<img src='/img/popcorn.png' alt='pocorn' className='nav__logo-img' />
			<p>Movie search API</p>
		</div>
	);
};

const SearchInput = () => {
	return (
		<input type='text' placeholder='Search movies...' className='nav__input' />
	);
};

const FoundElements = ({ result }: { result: number }) => {
	return (
		<div>
			<span>Found {result} results</span>
		</div>
	);
};

const NavBar = ({ numResult }: { numResult: number }) => {
	return (
		<nav className='nav'>
			<Logo />
			<SearchInput />
			<FoundElements result={numResult} />
		</nav>
	);
};

export default NavBar;
