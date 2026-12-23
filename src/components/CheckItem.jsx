function CheckItem({label, status}) {
  return (
    <div className= {`check-item ${status}`}>
    <p> {label}</p>
    </div>
  )
}

export default CheckItem;