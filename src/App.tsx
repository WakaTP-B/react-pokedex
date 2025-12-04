import { useState, useEffect } from 'react'
import List from './Composant/List'
import SearchBar from './Composant/SearchBar'
import Detail from './Composant/Detail'
import './style.css'


export type PokemonAPI = {
  id: number;
  name: string;
  sprite: string;
  image: string;
  apiTypes: {
    name: string;
    image: string;
  }[];
  apiPreEvolution?: {
    name: string;
    pokedexIdd: number;
  } | "none";
  apiEvolutions?: {
    name: string;
    pokedexId: number;
  }[];
};



export default function App() {

  const [allPokemons, setAllPokemons] = useState<PokemonAPI[]>([]);
  const [selectedPokemon, setSelectedPokemon] = useState<PokemonAPI | null>(null);
  const [searchInput, setSearchInput] = useState("");

  useEffect(() => {
    fetch("https://pokebuildapi.fr/api/v1/pokemon")
      .then((res) => res.json())
      .then((pokemon: PokemonAPI[]) => {
        setAllPokemons(pokemon);
      });
  }, []);

  // Filtre 
  const filteredPokemons = allPokemons.filter((filteredPokemon) => {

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

    <div className='page'>

      <div className='container-list'>
        <List
          pokemons={filteredPokemons}
          onSelect={setSelectedPokemon}
        />
      </div>

      <div className='right-container'>
        <SearchBar onSearch={setSearchInput} />
        <Detail
          pokemon={selectedPokemon}
          onSelect={setSelectedPokemon}
          allPokemons={allPokemons} />
      </div>

    </div>

  )
}

