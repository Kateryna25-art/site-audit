function IssueItem({text, level}) {
return (
  <div className={`issue-text ${level}`}>
    <p>{text} ({level})</p>
  </div>
)
}

export default IssueItem;