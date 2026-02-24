/*
Exercise 20
Copy the `catchPokemon` method that you just wrote above, and paste it below. Modify is so that you can just pass in the name of a Pokemon instead of an entire object, and the method will look up the Pokemon from the data set for you.

The string passed in should be allowed to be any case (for example, if the string 'PiKacHU' is passed to the function, it should match to 'Pikachu' in the data set). 

If there is not a match, then return a string noting that the selected Pokemon does not exist. Ensure you do not decrement the pokeball count if an invalid Pokemon name is passed in, and also ensure that the Pokemon isn't added to the `game.party` or the `game.collection`.

Solve Exercise 20 here:
*/
const game = {
  party: [],
  gyms: [
    { location: "Pewter City", completed: false, difficulty: 1 },
    { location: "Cerulean City", completed: false, difficulty: 2 },
    { location: "Vermilion City", completed: false, difficulty: 3 },
    { location: "Celadon City", completed: false, difficulty: 4 },
    { location: "Fuchsia City", completed: false, difficulty: 5 },
    { location: "Saffron City", completed: false, difficulty: 6 },
    { location: "Cinnabar Island", completed: false, difficulty: 7 },
    { location: "Viridian City", completed: false, difficulty: 8 },
  ],
  items: [
    { name: "potion", quantity: 4 },
    { name: "pokeball", quantity: 8 },
    { name: "rare candy", quantity: 99 },
  ],

  pokemon : [
  { number: 1, name: "Bulbasaur", type: "Grass", HP: 45, starter: true },
  { number: 4, name: "Charmander", type: "Fire", HP: 39, starter: true },
  { number: 7, name: "Squirtle", type: "Water", HP: 44, starter: true },
  { number: 25, name: "Pikachu", type: "Electric", HP: 35, starter: true },
  { number: 39, name: "Jigglypuff", type: "Normal", HP: 115, starter: false }
]

}

// Ensure collection exists
game.collection = game.collection || [];

// Updated catchPokemon method
game.catchPokemon = function(pokemonName) {
  // Find Pokémon by name (case-insensitive)
  const pokemonObj = this.pokemon.find(
    p => p.name.toLowerCase() === pokemonName.toLowerCase()
  );

  if (!pokemonObj) {
    // Pokémon not found
    return `The Pokémon "${pokemonName}" does not exist.`;
  }

  // Find pokeball
  const pokeball = this.items.find(item => item.name === "pokeball");

  if (pokeball.quantity <= 0) {
    console.log(`Not enough pokeballs to catch ${pokemonObj.name}!`);
    return;
  }

  // Decrease pokeball quantity
  pokeball.quantity--;

  // Add Pokémon to party if space is available
  if (this.party.length < 6) {
    this.party.push(pokemonObj);
  } else {
    // Extra Pokémon go to collection
    this.collection.push(pokemonObj);
  }

  console.log(`${pokemonObj.name} was caught!`);
};

//  Example usage
console.log(game.catchPokemon("PiKaChu"));  // Should find Pikachu
console.log(game.catchPokemon("Mewtwo"));   // Not in dataset

// Check results
console.log("Party:", game.party);
console.log("Collection:", game.collection);
console.log("Items:", game.items);