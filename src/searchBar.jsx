import { useState } from "react";

function SearchBar({search, setSearch}) {

  function handleChange(event){
    setSearch(event.target.value)
  }

  return (
    <form>
      <input
        type="text"
        placeholder="Search Pokémon..."
        value = {search}
        onChange={handleChange}
        autoComplete="off"
        id="searchBar"
      />
      <button type="button" id="searchBtn">
      <img src="img/search.png" alt="magnifier image" id="magnifier"/>
      </button>
    </form>
  );
}

export default SearchBar;