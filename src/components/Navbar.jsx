import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from 'react-bootstrap/Button';

const Navbar = () => {
    const [searchInput, setSearchInput] = useState("");
    const navigate = useNavigate();
    const handleSearch = (e) => {
        e.preventDefault();
        if(searchInput.trim()) {
            navigate(`/search?q=${searchInput}`);
            setSearchInput("");
        }
    }


  return (
    <nav className="navbar navbar-dark bg-black px-4 py-3 sticky-top">
        <a className="navbar-brand fw-bold" href="/">RAWG CLONE</a>
        <form className="d-flex w-40" onSubmit={handleSearch}>
            <input
            className="form-control bg-dark border-secondary text-white shadow-none"
            type="search"
            placeholder="Search games..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            />
            <Button variant="light" type="submit">Search</Button>
        </form>
    </nav>
  )
}

export default Navbar