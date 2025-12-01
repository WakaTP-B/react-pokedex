import { useEffect, useState } from "react";
import Pokemon from "./Pokemon";

type PokemonAPI = {
    id: number;
    name: string;
    sprite: string;
};

type ListProps = {
    searchInput: string;
};

export default function List({ searchInput }: ListProps) {

    const [allPokemons, setAllPokemons] = useState<PokemonAPI[]>([]);


    useEffect(() => {
        fetch("https://pokebuildapi.fr/api/v1/pokemon/limit/10")
            .then((res) => res.json())
            .then((pokemon: PokemonAPI[]) => {
                setAllPokemons(pokemon);
            });
    }, []);

    const filtered = allPokemons.filter((pokemonFiltered) =>
        pokemonFiltered.name.toLowerCase().includes(searchInput.toLowerCase())
    );

    return (
        <div>
            {filtered.map((pokemon) => (
                <Pokemon
                    key={pokemon.id}
                    id={pokemon.id}
                    name={pokemon.name}
                    image={pokemon.sprite}
                />
            ))}
        </div>
    );
}