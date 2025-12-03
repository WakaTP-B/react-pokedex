import Pokemon from "./Pokemon";
import type {PokemonAPI} from "../App";

// Type props List
type ListProps = {
    pokemons: PokemonAPI[];
    onSelect: (pokemon: PokemonAPI) => void;
};

export default function List({ onSelect, pokemons }: ListProps) {

    return (
        <div className="list">
            {pokemons.map((pokemon) => (
                <Pokemon
                    key={pokemon.id}
                    id={pokemon.id}
                    name={pokemon.name}
                    sprite={pokemon.sprite}
                    onClick={() => onSelect(pokemon)}
                />
            ))}
        </div>
    );
}
