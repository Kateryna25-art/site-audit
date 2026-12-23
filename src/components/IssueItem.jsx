function IssueItem({text, level}) {
return (
  <div className={`issue-text ${level}`}>
    <p>{text}</p>
  </div>
)
}

export default IssueItem;