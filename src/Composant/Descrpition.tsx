import Pokemon from "./Pokemon";

export default function Detail() {

    return (
        <div className="detail">
            <span className="detail-id">#ID</span>
            <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png" alt="" />
            <span className="detail-name">NAME</span>
            <span className="detail-type">TYPES</span>
            <div>
                <span>Évolution</span>
                <Pokemon />
            </div>
        </div>
    )
}