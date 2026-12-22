function CheckItem({label, status}) {
  return (
    <div className= {`check-item ${status}`}>
    <p> {label}: {status}</p>
    </div>
  )
}

export default CheckItem;