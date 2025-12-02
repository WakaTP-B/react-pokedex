type PokemonProps = {
    id: number,
    name: string,
    image: string
    onClick?: () => void;
}

export default function Pokemon({ id, name, image, onClick }: PokemonProps) {

    return (
        <div className="card" onClick={onClick}>
            <div className="pokeInfo">
                <strong>#{id}</strong>
                <p>{name}</p>
            </div>
            <img className="sprite" src={image} alt={name} />
        </div>
    );
}