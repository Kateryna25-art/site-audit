function CheckItem({label, status}) {
  return (
    <div className="check-item">
    <p> {label}: {status}</p>
    </div>
  )
}

export default CheckItem;