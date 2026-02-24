/*
Exercise 7
1. Evolve the starter Pokémon you added to your party earlier. Each starter Pokémon evolves into a specific one.
2. How would you replace the current starter Pokémon in your party with its evolved form?

Hint: 
  - Pokemon 1: Bulbasaur evolves into Pokemon 2: Ivysaur
  - Pokemon 4: Charmander evolves into Pokemon 5: Charmeleon
  - Pokemon 7: Squirtle evolves into Pokemon 8: Wartortle
  - Pokemon 25: Pikachu evolves into Pokemon 26: Raichu

More Hints: The existing starter Pokemon will be *replaced* in your party with the Pokemon it evolved into. When working with an array of objects, the splice() array method is ideal for replacing one element with another. 


Solve Exercise 7 here:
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

}

const pokemon = [
  { number: 1, name: "Bulbasaur", type: "Grass", HP: 45, starter: true },
  { number: 4, name: "Charmander", type: "Fire", HP: 39, starter: true },
  { number: 7, name: "Squirtle", type: "Water", HP: 44, starter: true },
  { number: 25, name: "Pikachu", type: "Electric", HP: 35, starter: true },
  { number: 39, name: "Jigglypuff", type: "Normal", HP: 115, starter: false }
];

const evolutions = {
  1: { number: 2, name: "Ivysaur", type: "Grass", HP: 60, starter: false },
  4: { number: 5, name: "Charmeleon", type: "Fire", HP: 58, starter: false },
  7: { number: 8, name: "Wartortle", type: "Water", HP: 59, starter: false },
  25: { number: 26, name: "Raichu", type: "Electric", HP: 60, starter: false }
};

// Loop through party and evolve starters
for (let i = 0; i < game.party.length; i++) {
  const currentPokemon = game.party[i];

  // Check if this Pokemon has an evolution
  if (evolutions[currentPokemon.number]) {
    // Replace current Pokemon with evolved form
    game.party.splice(i, 1, evolutions[currentPokemon.number]);
  }
}

console.log(game.party);