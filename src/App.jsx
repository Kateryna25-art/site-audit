
import { useState, useEffect} from 'react';
function ResultCard(props) {
  return (
    <div className = "card">
      <h2>{props.title}</h2>
      <p>Score: {props.score}</p>
    </div>
  );
}

function IssueItem({text, level, count}) {
return (
  <div className="issue-text">
    <p>{text} - {count} ({level})</p>
  </div>
)
}

function CheckItem({label, status, time}) {
  return (
    <div className="check-item">
    <p> {label}: {status} ({time} ms)</p>
    </div>
  )
}

function UrlForm({onCheck}) {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
e.preventDefault();
if(!url.startsWith('https://')){
  setError('Please enter a valid URL starting with https://');
  return;
}
setError('');
onCheck(url);
setUrl('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
      type="text"
      placeholder="https://kateryna-dev.pro"
      value={url}
      onChange={(e) => setUrl(e.target.value)} />
      <button type="submit">Check</button>
      {error && <p>{error}</p>}
    </form>
  )
}
function HistoryList({history}) {
  return (
    <>
    <h2>History</h2>
    {history.length === 0 ? <p>No checks yet.</p> : history.map((item) => (
      <p key={item.id}>{item.url}</p>
    ))}
    </>
  )
}
function Section({title, children}){
  return (
    <div className="section">
      <h2>{title}</h2>
      {children}
    </div>
  );
}

function App() {
const [auditCount, setAuditCount] = useState(() => {
  const saved = localStorage.getItem('auditCount');
  return saved ? JSON.parse(saved) : 0;
});
const [issuesLeft, setIssuesLeft] = useState(() =>{
  const saved = localStorage.getItem('issuesLeft');
  return saved ? JSON.parse(saved) : 5;
});
const [checkedUrl, setCheckedUrl] = useState(() => {
  const saved = localStorage.getItem('checkedUrl');
  return saved ? JSON.parse(saved) : '';
});
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('history');
    return saved ? JSON.parse(saved) : [];
  });



  useEffect(() => {
   localStorage.setItem('history', JSON.stringify(history));
   
  }, [history]);
useEffect(() => {
  localStorage.setItem('auditCount', JSON.stringify(auditCount));
}, [auditCount]);

useEffect(() => {
  localStorage.setItem('issuesLeft', JSON.stringify(issuesLeft));
}, [issuesLeft]);
useEffect(() => {
  localStorage.setItem('checkedUrl',JSON.stringify(checkedUrl));
}, [checkedUrl]);

  const issues = [
    {id: 1, text: 'Missing alt attributes on images', level: 'warning', count: 3},
    {id: 2, text: 'Missing meta description', level: 'critical', count: 1},
    {id: 3, text: 'Missing heading tags', level: 'info', count: 1},
  ];
  function handleCheck(url){
    const newItem = {id: Date.now(),url: url};
    setHistory ([...history, newItem]);
    setCheckedUrl(url);
  }
  const checks = [
    { id: 1,label: 'HTTPS', status: 'passed', time: 120},
    {id: 2, label: 'Mobile friendly', status: 'failed', time: 130},
    {id:3, label: 'Page title', status: 'passed', time: 140}, 
  ];
  const scores = [
    {id: 1, title: 'Performance', score: 87},
    {id: 2, title: 'SEO', score: 92},
     {id: 3, title: 'Accessibility', score: 74},
  ];
  
  return (
    <>
      <h1>Website audit</h1>
<UrlForm onCheck={handleCheck} />
    {checkedUrl && <p>Checking: {checkedUrl}</p>}
 <HistoryList history={history} />
    
      {scores.map((item) => (
        <ResultCard key={item.id} title={item.title} score={item.score} />
      ))}
<button onClick={() => setAuditCount(auditCount < 10 ? auditCount +1 : 10)}>Run audit</button>
<p>Audits run: {auditCount}</p>
<p>{auditCount > 5  && `Too many audits!`}</p>
<button onClick={() => setIssuesLeft(issuesLeft > 0 ? issuesLeft -1 : 0)}>Fix Issue</button>
<button onClick={() => setAuditCount(0)}>Reset Audit</button>
<p>Issues left: { issuesLeft }</p>
<p>{issuesLeft > 0 ? `Keep fixing ${ issuesLeft }` : `All issues fixed`}</p>

      <Section title="Issues">
{ issues.length === 0 ? <p>No issues found.</p> :issues.map((item) => (
        <IssueItem key={item.id} text={item.text} level={item.level} count={item.count}/>
      ))}
      </Section>
      
   
    
      <Section title="Checks">
 {checks.map((item) => (
        <CheckItem key={item.id} label={item.label} status={item.status} time={item.time} />
      ))}
      </Section>
     
    
    </>
  );
}
export default App




