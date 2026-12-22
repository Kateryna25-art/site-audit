import { useState } from 'react';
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

export default UrlForm;