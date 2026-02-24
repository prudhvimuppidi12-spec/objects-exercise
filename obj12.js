/*
Exercise 12
1. Similar to Exercise 6, now complete gyms with a difficulty below 6. How will you approach this?
 (change the value of `complete` in the qualifying objects from false to true).

Solve Exercise 12 here:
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

game.catchPokemon = function(pokemonObj) {
  // Add Pokémon to party
  this.party.push(pokemonObj);

  // Decrease pokeball quantity
  const pokeball = this.items.find(item => item.name === "pokeball");
  pokeball.quantity--;
};

// Catch Pikachu
game.catchPokemon(game.pokemon[3]);

console.log(game.party);   // Shows caught Pokémon
console.log(game.items);   // Shows updated pokeball count