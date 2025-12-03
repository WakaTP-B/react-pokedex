type PokemonProps = {
    id: number,
    name: string,
    sprite: string
    onClick?: () => void;
}

export default function Pokemon({ id, name, sprite, onClick }: PokemonProps) {

    return (
        <div className="card" onClick={onClick}>
            <div className="pokeInfo">
                <strong>#{id}</strong>
                <p>{name}</p>
            </div>
            <img className="sprite" src={sprite} alt={name} />
        </div>
    );
}