/*
Exercise 19
Copy the `catchPokemon` method that you just wrote above, and paste it below. The time has come to make it so that we cannot catch a Pokemon when we do not have any pokeballs to catch it with. 

Modify the method so that if there are no pokeballs a message will be displayed that there are not enough pokeballs to catch the desired Pokemon.

Also, ensure that the Pokemon isn't added to the `game.party` or the `game.collection`.

Solve Exercise 19 here:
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

// Add collection property if it doesn't exist
game.collection = game.collection || [];

// Updated catchPokemon method
game.catchPokemon = function(pokemonObj) {
  // Find pokeball item
  const pokeball = this.items.find(item => item.name === "pokeball");

  // Check if there are any pokeballs
  if (pokeball.quantity <= 0) {
    console.log(`Not enough pokeballs to catch ${pokemonObj.name}!`);
    return; // Stop execution, do not add Pokémon
  }

  // Decrease pokeball quantity
  pokeball.quantity--;

  // Add Pokémon to party if space is available
  if (this.party.length < 6) {
    this.party.push(pokemonObj);
  } else {
    // Extra Pokémon go into collection
    this.collection.push(pokemonObj);
  }
};

// Example usage
game.catchPokemon(game.pokemon[0]); // Bulbasaur
game.catchPokemon(game.pokemon[1]); // Charmander

// Simulate running out of pokeballs
game.items.find(item => item.name === "pokeball").quantity = 0;
game.catchPokemon(game.pokemon[2]); // Squirtle → should fail

console.log("Party:", game.party);
console.log("Collection:", game.collection);
console.log("Items:", game.items);