/*
Exercise 18
Add a new property to the `game` object called `collection` and initialize its value to an empty array.

Copy the `catchPokemon` method you wrote in Exercise Twelve and paste it below. Modify it so that:
  - Ensure that no more than six Pokemon can be in the party at any time. 
    Excess Pokemon should be placed in the `game.collection` array.
  - It's up to you how to distribute Pokemon in a situation where more than six 
    would be placed into the `game.party` array.

Again, for this exercise, it's okay to have a negative number of pokeballs.

After updating the method, use it by calling it and passing in a pokemon object of your choice from the `pokemon` data to catch it.

Also, log the `game.items` array to confirm that the pokeball quantity is being decremented.

Solve Exercise 18 here:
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

// Add the collection property
game.collection = [];

// Updated catchPokemon method
game.catchPokemon = function(pokemonObj) {
  // Add Pokémon to party if less than 6
  if (this.party.length < 6) {
    this.party.push(pokemonObj);
  } else {
    // Extra Pokémon go to collection
    this.collection.push(pokemonObj);
  }

  // Decrease pokeball quantity
  const pokeball = this.items.find(item => item.name === "pokeball");
  pokeball.quantity--;
};

// Example usage: catching multiple Pokémon
game.catchPokemon(game.pokemon[0]); // Bulbasaur
game.catchPokemon(game.pokemon[1]); // Charmander
game.catchPokemon(game.pokemon[2]); // Squirtle
game.catchPokemon(game.pokemon[3]); // Pikachu
game.catchPokemon(game.pokemon[4]); // Jigglypuff
game.catchPokemon(game.pokemon[0]); // Bulbasaur duplicate
game.catchPokemon(game.pokemon[1]); // Charmander duplicate (should go to collection)

// Check results
console.log("Party:", game.party);
console.log("Collection:", game.collection);
console.log("Items:", game.items);