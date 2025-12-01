import { useEffect, useState } from "react";

export default function List() {

    const [allPokemons, setAllPokemons] = useState([]);

    useEffect(() => {
        fetch("https://pokebuildapi.fr/api/v1/pokemon/limit/10")
            .then((response) => response.json())
            .then((pokemon) => {
                // on stocke les pokemons dans le state
                setAllPokemons(pokemon);
            });
    }, []);

    return (
        <div>
            {allPokemons.map((pokemon) => (
                <img src={pokemon.sprite} alt={pokemon.name} />
            ))}
        </div>
    );
}
