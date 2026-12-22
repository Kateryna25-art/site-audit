function IssueItem({text, level}) {
return (
  <div className="issue-text">
    <p>{text} ({level})</p>
  </div>
)
}

export default IssueItem;