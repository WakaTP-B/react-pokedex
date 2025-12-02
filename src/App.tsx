import { useState } from 'react'
import List from './Composant/List'
import SearchBar from './Composant/SearchBar'
import Detail from './Composant/Detail';
import './style.css'

type PokemonAPI = {
  id: number;
  name: string;
  sprite: string;
};

export default function App() {

  const [searchInput, setSearchInput] = useState("");
  const [selectedPokemon, setSelectedPokemon] = useState<PokemonAPI | null>(null);

  return (

    <div className='page'>

      <div className='container-list'>
        <List searchInput={searchInput} onSelect={setSelectedPokemon} />
      </div>

      <div className='right-container'>
        <SearchBar onSearch={setSearchInput} />
        <Detail pokemon={selectedPokemon} />
      </div>

    </div>

  )
}

