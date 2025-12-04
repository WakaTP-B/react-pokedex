import type { PokemonAPI } from "../App";
import Pokemon from "./Pokemon";

type DetailProps = {
    pokemon: PokemonAPI | null;
    onSelect: (pokemon: PokemonAPI) => void;
    allPokemons: PokemonAPI[];
};

export default function Detail({ onSelect, pokemon, allPokemons }: DetailProps) {

    const getSpriteUrl = (id: number) =>
        `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;


    if (!pokemon) {
        return <div className="detail">Sélectionnez un Pokémon</div>;
    }

    const preEvo =
        pokemon.apiPreEvolution && pokemon.apiPreEvolution !== "none" ?
            pokemon.apiPreEvolution.pokedexIdd :
            null;

    const evolutions = pokemon.apiEvolutions || [];

    return (
        <div className="detail">
            <span className="detail-id">#{pokemon.id}</span>
            <img src={pokemon.image} alt={pokemon.name} className="poke-img" />
            <h2 className="detail-name">{pokemon.name}</h2>


            {/* Type */}
            <h3>Type{pokemon.apiTypes.length > 1 ? "s" : ""}</h3>
            <div className="container-types">
                {pokemon.apiTypes.map((type) => (
                    <img
                        key={type.name}
                        src={type.image}
                        alt={type.name}
                        className="type-icon"
                    />
                ))}
            </div>


            {/* Évolutions */}
            <div className="evo-container">

                {/* Pré-évo */}
                {pokemon.apiPreEvolution && pokemon.apiPreEvolution !== "none" && (
                    <div className="pre-evo">
                        <h3>Pré-évolution</h3>
                        <Pokemon
                            id={pokemon.apiPreEvolution.pokedexIdd}
                            name={pokemon.apiPreEvolution.name}
                            sprite={getSpriteUrl(pokemon.apiPreEvolution.pokedexIdd)}
                            onClick={() => {
                                if (preEvo) {
                                    const fullInfo = allPokemons.find(p => p.id === preEvo);
                                    if (fullInfo) onSelect(fullInfo);
                                }
                            }}
                        />
                    </div>
                )}

                {/* Évo */}
                {pokemon.apiEvolutions && pokemon.apiEvolutions.length > 0 && (
                    <div className="evo">
                        <h3>Évolution</h3>
                        <div className="evolution-list">
                            {pokemon.apiEvolutions.map((evo) => (
                                <Pokemon
                                    key={evo.pokedexId}
                                    id={evo.pokedexId}
                                    name={evo.name}
                                    sprite={getSpriteUrl(evo.pokedexId)}
                                    onClick={() => {
                                        if (evolutions) {

                                            const fullInfo = allPokemons.find(p => p.id === evo.pokedexId);
                                            if (fullInfo) onSelect(fullInfo);
                                        }
                                    }}
                                />
                            ))}
                        </div>
                    </div>
                )}

            </div>
        </div>
    )
}