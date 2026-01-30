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

const FoundElements = () => {
	return (
		<div>
			<span>Found X results</span>
		</div>
	);
};

const NavBar = () => {
	return (
		<nav className='nav'>
			<Logo />
			<SearchInput />
			<FoundElements />
		</nav>
        
	);
};

export default NavBar;
