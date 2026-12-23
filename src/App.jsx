
import { useState, useEffect} from 'react';
import ResultCard from './components/ResultCard';
import IssueItem from './components/IssueItem';
import CheckItem from './components/CheckItem';
import UrlForm from './components/UrlForm';
import HistoryList from './components/HistoryList';
import Section from './components/Section';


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
    {loading && <p className="status loading">Analyzing site, this can take up to 30 seconds...</p>}
    {apiError && <p className="status error">Something went wrong: {apiError}</p>}
 
    {scores.length > 0 && 
    (
      <>
      <div className="scores">
      {scores.map((item) => (
        <ResultCard key={item.id} title={item.title} score={item.score} />
      ))}
    </div>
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
    )}
    <HistoryList history={history} onDelete = {handleDelete} onClear = {handleClear} />
    </>
  );
}
export default App





