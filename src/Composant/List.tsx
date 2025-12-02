import { useEffect, useState } from "react";
import Pokemon from "./Pokemon";

// Type data API
type PokemonAPI = {
    id: number;
    name: string;
    sprite: string;
};

// Type props List
type ListProps = {
    searchInput: string;
};

export default function List({ searchInput }: ListProps) {

    const [allPokemons, setAllPokemons] = useState<PokemonAPI[]>([]);

    useEffect(() => {
        fetch("https://pokebuildapi.fr/api/v1/pokemon/limit/100")
            .then((res) => res.json())
            .then((pokemon: PokemonAPI[]) => {
                setAllPokemons(pokemon);
            });
    }, []);

    // Filtre 
    const filtered = allPokemons.filter((filteredPokemon) => {

        const lowerInput = searchInput.toLowerCase();

        // By name
        const matchName = filteredPokemon.name
            .toLowerCase()
            .includes(lowerInput);
        // By #ID
        const matchId = filteredPokemon.id
            .toString()
            .includes(lowerInput);

        return matchName || matchId;
    });

    return (
        <div className="list">
            {filtered.map((pokemon) => (
                <Pokemon
                    key={pokemon.id}
                    id={pokemon.id}
                    name={pokemon.name}
                    image={pokemon.sprite}
                    onClick={() => onSelect(pokemon)}
                />
            ))}
        </div>
    );
}
