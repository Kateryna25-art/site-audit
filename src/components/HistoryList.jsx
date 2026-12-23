function HistoryList({history, onDelete, onClear}) {
  return (
    <div className="section history">
      <div className="history-header">
    <h2>History</h2>
    <button onClick={onClear}>Clear history</button>
    </div>
   
    {history.length === 0 ? <p>No checks yet.</p> : (
       <ul className="history-list">
        {history.map((item) => (
      <li key={item.id}>{item.url}<button onClick={()=>onDelete(item.id)}>Delete</button></li>
    ))}
      </ul>
    )}
  </div>
  )
}


export default HistoryList;