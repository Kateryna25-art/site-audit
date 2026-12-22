function HistoryList({history, onDelete, onClear}) {
  return (
    <>
    <h2>History</h2>
    <button onClick={onClear}>Clear history</button>
    {history.length === 0 ? <p>No checks yet.</p> : history.map((item) => (
      <p key={item.id}>{item.url}<button onClick={()=>onDelete(item.id)}>Delete</button></p>
    ))}
    </>
  )
}

export default HistoryList;