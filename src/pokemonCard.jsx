import { useState } from "react";

function PokemonCard({pokemon}) {

  function AbilityString(abilities){
    let string = '';
    abilities.forEach(element => {
      if (element != abilities[-1]){
        element = element + ", "
      }
      string += element;
    });
    return string;
  }
  function TypeFontColor(type){
    switch (type){
        case "bug":
            return `#6ba001`;
        case "dark":
            return `#ffffff`;
        case "dragon":
            return `#006cc5`;
        case "electric":
            return `#c7a200`;
        case "fairy":
            return `#d43dca`;
        case "fight":
            return `#cf3e69`;
        case "fire":
            return `#fe7e22`;
        case "flying":
            return `#5572b0`;
        case "ghost":
            return `#5268ac`;
        case "grass":
            return `#1c940e`;
        case "ground":
            return `#da7744`;
        case "ice":
            return `#249383`;
        case "normal":
            return `#ffffff`;
        case "poison":
            return `#ab6ac9`;
        case "psychic":
            return `#d25256`;
        case "rock":
            return `#877b57`;
        case "steel":
            return `#437385`;
        case "water":
            return `#4086d1`;
        default:
            return `#ffffff`;
    }
  }

  return (
    <div className="card">
        <div className="img-part">
            <img src={pokemon.imglink} alt={`${pokemon.name} image`} className="pokemon"/> 
            <div className="PKMtype">
                <p style={{color: TypeFontColor(pokemon.type)}}><b>{pokemon.type}</b> </p>
                <img src={pokemon.type}/>
            </div>
        </div>
        <div className="description">
                <p className="name">{pokemon.name}</p>
                <p className="category">{pokemon.category}</p>
                <p>Height: {pokemon.height}m
                    <br/>Weight: {pokemon.weight}kg
                    <br/>Ability: {AbilityString(pokemon.abilities)}
                </p>
        </div>
    </div>
  );
}

export default PokemonCard;

//question: I thought const[var, setter] = useState(initial value) was the way I set up a setter, but here, I don't need it? why

// also, update your learning-coach skill.md: when introducing a new concept, always explain the differece from a similar existing concpet(e.g. introducing interface comparing to class), show examples, and its purpose(e.g.what is the benefit and cases of using interface instead of class?)