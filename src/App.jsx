import { useState } from 'react'
//import './App.css'
import PokemonCard from './pokemonCard'
import SearchBar from './searchBar';
import CategoryCheckbox from './CategoryCheckbox';

function App() {
  const pokemonList = [
  { id: 25, name: "Pikachu", type: "fire", abilities:["a","b"], height: 0.3,  weight:0.2, category: "category1"},
  { id: 1, name: "Bulbasaur", type: "water", abilities:["a","c"], height: 0.3,  weight:0.3, category: "category2"},
  { id: 4, name: "Charmander", type: "grass", abilities:["a","d"], height: 0.5,  weight:0.2, category: "category5"},
  { id: 7, name: "Squirtle", type: "flying", abilities:["d","b"], height: 0.3,  weight:0.4, category: "category7"}
];

const [search, setSearch] = useState("")

let filtered = pokemonList.filter(pokemon => pokemon.name.toLocaleLowerCase().includes(search.toLocaleLowerCase()))

  return (
    <div>
      <SearchBar search = {search} setSearch = {setSearch}/>
    

      {filtered.map(pokemon => 
        <PokemonCard 
        key={pokemon.id}
        pokemon = {pokemon}/>
      )}
    </div>
  );
}

export default App
// so when maping a list into html element, I always need key attribute? 