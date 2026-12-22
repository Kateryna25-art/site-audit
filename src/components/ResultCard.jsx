function ResultCard(props) {
  return (
    <div className = {`card ${getScoreClass(props.score)}`}>
      <h2>{props.title}</h2>
      <p>Score: {props.score}</p>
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