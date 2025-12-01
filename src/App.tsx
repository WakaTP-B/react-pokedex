import { useState } from 'react'
import Pokemon from './Composant/Pokemon'
import List from './Composant/List'
import SearchBar from './Composant/SearchBar'


export default function App() {

 const [searchInput, setSearchInput] = useState("");

  return (
    <div>
      <SearchBar onSearch={setSearchInput} />
      <List searchInput={searchInput} />
    </div>
  )
}

