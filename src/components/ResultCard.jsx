function ResultCard(props) {
  return (
    <div className = "card">
      <h2>{props.title}</h2>
      <p>Score: {props.score}</p>
    </div>
  );
}

export default ResultCard;