function CategoryCheckbox(type){

    function TypeFontColor(type){
        switch (type){
            case "bug":
                return `color: #6ba001`;
            case "dark":
                return `color: #ffffff`;
            case "dragon":
                return `color: #006cc5`;
            case "electric":
                return `color: #c7a200`;
            case "fairy":
                return `color: #d43dca`;
            case "fight":
                return `color: #cf3e69`;
            case "fire":
                return `color: #fe7e22`;
            case "flying":
                return `color: #5572b0`;
            case "ghost":
                return `color: #5268ac`;
            case "grass":
                return `color: #1c940e`;
            case "ground":
                return `color: #da7744`;
            case "ice":
                return `color: #249383`;
            case "normal":
                return `color: #ffffff`;
            case "poison":
                return `color: #ab6ac9`;
            case "psychic":
                return `color: #d25256`;
            case "rock":
                return `color: #877b57`;
            case "steel":
                return `color: #437385`;
            case "water":
                return `color: #4086d1`;
            default:
                return `color: #ffffff`;
        }
  }

return(
    <div className="checksets">
        <input type="checkbox" className="checkboxes" id="elementalType8" value={type}/>
        <label style={TypeFontColor(type)}> {type.totitlecase()} <img src={`img/${type}.png`}/></label>
    </div>
    // if this doesn't work, do name = "something" in input, and for = "somethingsame" in label.
    )
}

export default CategoryCheckbox;