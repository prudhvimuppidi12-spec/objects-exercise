/*
Exercise 5
1. Choose three more Pokémon from the `pokemon` array and add them to your party.
2. Consider different attributes like 'type' or 'HP' for your selection. Which array method will you use to add them?


Solve Exercise 5 here:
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
  difficulty: "Medium"
};

// Sample pokemon array
const pokemon = [
  { number: 1, name: "Bulbasaur", type: "Grass", HP: 45, starter: true },
  { number: 4, name: "Charmander", type: "Fire", HP: 39, starter: true },
  { number: 7, name: "Squirtle", type: "Water", HP: 44, starter: true },
  { number: 25, name: "Pikachu", type: "Electric", HP: 35, starter: true },
  { number: 39, name: "Jigglypuff", type: "Normal", HP: 115, starter: false },
  { number: 52, name: "Meowth", type: "Normal", HP: 40, starter: false },
  { number: 63, name: "Abra", type: "Psychic", HP: 25, starter: false },
  { number: 133, name: "Eevee", type: "Normal", HP: 55, starter: false }
];

// --- Exercise 4: Add first starter Pokémon ---
const starterPokemon = pokemon.find(p => p.starter);
game.party.push(starterPokemon);

// --- Exercise 5: Add three more Pokémon based on attributes ---
const additionalPokemon = pokemon.filter(p => 
  !p.starter && ["Jigglypuff", "Abra", "Eevee"].includes(p.name)
);

// Add them to the party
game.party.push(...additionalPokemon);  // Using spread operator to push multiple at once

// Output the party
console.log("Game party after adding 4 Pokémon:", game.party);