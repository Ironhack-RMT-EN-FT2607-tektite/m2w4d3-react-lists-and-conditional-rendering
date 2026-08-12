// Iteration 2. import here the array of characters in "./data/characters". Use the imported data to render a card for each character in the data. Do it inside div#character-list.

import allCharacters from "../data/characters"
console.log(allCharacters)

function CharacterList() {
  return (
    <div>

      <h2>Characters</h2>

      <div id="character-list" className="container">
        {/* your iteration 2 code here. Below is the structure for each character in the data */}

        {allCharacters.map(({name, color, weapon}) => {

          return (
            <div className="container" style={{ backgroundColor: color }}>
              <h3>Name: {name}</h3>
              <p>Weapon: {weapon}</p>
              <span className="emoji">{ name === "splinter" ? "🐀" : "🐢" }</span>

              {/* { name === "splinter" ? <span className="emoji">🐀</span> : <span className="emoji">🐢</span>} */}

              {/* <span className="emoji">{name === "donatello" ? "🌟" : null}</span> */}
              {/* { name === "donatello" ? <span className="emoji">🌟</span> : null} */}
              { name === "donatello" && <span className="emoji">🌟</span> }

            </div>
          )
        })}

      </div>

    </div>
  );
}
export default CharacterList;
