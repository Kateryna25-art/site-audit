
import { useState, useEffect} from 'react';
function ResultCard(props) {
  return (
    <div className = "card">
      <h2>{props.title}</h2>
      <p>Score: {props.score}</p>
    </div>
  );
}

function IssueItem({text, level}) {
return (
  <div className="issue-text">
    <p>{text} ({level})</p>
  </div>
)
}

function CheckItem({label, status}) {
  return (
    <div className="check-item">
    <p> {label}: {status}</p>
    </div>
  )
}

function UrlForm({onCheck, loading}) {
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
      <button type="submit" disabled={loading}>Check</button>
      {error && <p>{error}</p>}
    </form>
  )
}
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
function Section({title, children}){
  return (
    <div className="section">
      <h2>{title}</h2>
      {children}
    </div>
  );
}

function loadValue(key, defaultValue){
  const saved = localStorage.getItem(key);
 if (saved === null || saved === 'undefined') return defaultValue;
 try{
  return JSON.parse(saved);
 }catch{
  return defaultValue;
 }
}

function App() {
const [checkedUrl, setCheckedUrl] = useState(() => loadValue('checkedUrl', ''));
  const [history, setHistory] = useState(() => loadValue('history', []));
   const [scores, setScores] = useState([])
const [loading, setLoading] = useState(false)
 const [apiError, setApiError] = useState('')
  const [issues, setIssues] = useState([])
  const [checks, setChecks] = useState([])

  useEffect(() => {
   localStorage.setItem('history', JSON.stringify(history));
   
  }, [history]);

useEffect(() => {
  localStorage.setItem('checkedUrl',JSON.stringify(checkedUrl));
}, [checkedUrl]);
    
  async function handleCheck(url){
    const newItem = {id: Date.now(),url: url};
    setHistory ([...history, newItem]);
    setCheckedUrl(url);
    const apiUrl = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(url)}&category=performance&category=seo&category=accessibility&category=best-practices&key=${import.meta.env.VITE_PAGESPEED_KEY}`
    setLoading(true)
  setApiError('')
  setScores([])
  setIssues([])
 setChecks([])
    try{
const response = await fetch (apiUrl);
if(!response.ok) {
  const errorData = await response.json()
  throw new Error(errorData.error.message)
}
 const data = await response.json()
 const audits = Object.values(data.lighthouseResult.audits)

 const problemAudits = audits.filter(
  (audit)=>audit.score !== null && audit.score < 1
 );
  const newIssues = problemAudits.map((audit)=>({
    id: audit.id,
    text: audit.title,
    level: audit.score === 0 ? 'critical' : 'warning'
  }))
  setIssues(newIssues)
  const checkList = [
    {id: 'is-on-https', label: 'HTTPS'},
    {id: 'meta-viewport', label: 'Mobile friendly'},
    {id: 'document-title', label: 'Page title'}
  ];

  const newChecks = checkList.map((check)=> {
const audit = data.lighthouseResult.audits[check.id];
return{
  id: check.id,
  label: check.label,
  status: audit.score === 1 ? 'passed' : 'failed'
};
  });
  setChecks(newChecks)
 
 
  const categories = data.lighthouseResult.categories
setScores([
  {id: 1, title: 'Performance', score: Math.round(categories.performance.score * 100)},
  {id: 2, title: 'SEO', score: Math.round(categories.seo.score *100)},
  {id: 3, title: 'Accessibility', score: Math.round(categories.accessibility.score * 100)}
]);
    }catch(error){
      setApiError(error.message)
      console.log('Error:', error.message)
    }finally{
      setLoading(false)
    }
    
  }
  function handleDelete(id){
   setHistory(history.filter((item)=> item.id !== id))
  }

  function handleClear(){
     setHistory([])
  }
  

  return (
    <>
      <h1>Website audit</h1>
<UrlForm onCheck={handleCheck} loading={loading}/>
    {checkedUrl && <p>Checking: {checkedUrl}</p>}
    {loading && <p>Analyzing site, this can take up to 30 seconds...</p>}
    {apiError && <p>Something went wrong: {apiError}</p>}
 <HistoryList history={history} onDelete = {handleDelete} onClear = {handleClear} />
    
      {scores.map((item) => (
        <ResultCard key={item.id} title={item.title} score={item.score} />
      ))}

      <Section title="Issues">
{ issues.length === 0 ? <p>No issues found.</p> :issues.map((item) => (
        <IssueItem key={item.id} text={item.text} level={item.level}/>
      ))}
      </Section>
    
      <Section title="Checks">
 {checks.map((item) => (
        <CheckItem key={item.id} label={item.label} status={item.status} />
      ))}
      </Section>
    </>
  );
}
export default App





