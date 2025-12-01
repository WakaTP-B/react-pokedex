type PokemonProps = {
    id: number,
    name: string,
    image: string
}

export default function Pokemon({ id, name, image }: PokemonProps) {

    return (
        <div className="card">
            <div className="pokeInfo">
                <strong>#{id}</strong>
                <p>{name}</p>
            </div>
            <img className="sprite" src={image} alt={name} />
        </div>
    );
}