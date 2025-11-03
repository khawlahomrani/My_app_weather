import React from "react";
import '../style/Search.css';

function Search({ onSearch }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const city = e.target.elements['city-input'].value.trim();
    if (onSearch) onSearch(city);
    else console.log('Recherche :', city);
  };

  return (
    <form className="search-section" onSubmit={handleSubmit}>
      <label htmlFor="city-input" className="search-label">Entrez une ville</label>
      <input id="city-input" name="city-input" type="text" className="search-input" placeholder="Nom de la ville" />
      <button type="submit" className="search-button">OK</button>
    </form>
  );
}

export default Search;
