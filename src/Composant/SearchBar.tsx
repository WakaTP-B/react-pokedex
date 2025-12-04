import { useState } from "react";

type SearchBarProps = {
    onSearch: (input: string) => void;
};

export default function SearchBar({ onSearch }: SearchBarProps) {

    const [value, setValue] = useState("");
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        setValue(newValue);
        onSearch(newValue);
    };

    return (
        <div className="search-bar">
            <span className="search-icon">🔍</span>
            <input
                className="search-input"
                type="text"
                placeholder="Nom ou #ID"
                value={value}
                onChange={handleChange} />
        </div>
    )
}