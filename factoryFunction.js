function Mypokemon (name) {
    const pokemon = {}
    pokemon.name = name;
    pokemon.talk = function talk() {
        console.log(`Grrr.... ${name}`);
    }

    return pokemon;
}

const firstPokemon = Mypokemon("Pikachu");
const secondPokemon = Mypokemon("Charizad");

firstPokemon.talk();
secondPokemon.talk();


/* Constructor function */

function Pokemon (pokeName) {
    this.pokeName = pokeName;
    this.talk = function () {
        console.log(`Yrrr... ${pokeName}`);
    }
}

const pika = new Pokemon("PikaChu");
console.log(pika.talk());
