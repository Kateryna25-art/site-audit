function ResultCard(props) {
  return (
    <div className = {`card ${getScoreClass(props.score)}`}>
      <div className="score">{props.score}</div>
      <h2>{props.title}</h2>
    </div>
  );
}

function getScoreClass(score) {
if(score >= 90){
  return 'good'
}
if(score >= 50){
  return 'average'
}else{
return 'poor'
}
}


export default ResultCard;