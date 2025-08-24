import "./card.css";

export default function Card({ titulo, conteudo }) {
  return (
    <div className="card">
      <h1>{titulo}</h1>
      <div>
        <p>{conteudo}</p>
      </div>
    </div>
  );
}
