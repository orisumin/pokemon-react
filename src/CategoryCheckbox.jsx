function CategoryCheckbox({ type }){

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

return(
    <div className="checksets">
        <input type="checkbox" className="checkboxes" id={`elementalType-${type}`} value={type}/>
        <label htmlFor={`elementalType-${type}`} style={{ color: TypeFontColor(type) }}>
            {type[0].toUpperCase() + type.slice(1)}
            <img src={`/img/${type}.png`} alt={`${type} type`} />
        </label>
    </div>
    )
}

export default CategoryCheckbox;