import { useState } from 'react'
import './App.css'
import { usePoem } from './getPoem';

function App() {
  const [search, setSearch] = useState('')
  const { mutate, data: poemResult, isPending, isError, error} = usePoem();

  const handleSubmit = (e) => {
    e.preventDefault();
    mutate(search);
  }

  const poem = poemResult?.[0];

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search a word or phrase"
        />
        <button type="submit" disabled={isPending}>
          {isPending ? 'Searching...' : 'Find poem'}
        </button>
      </form>

      {isError && <p>Error: {error.message}</p>}

      {poemResult?.length === 0 && <p>No poems found.</p>}

      {poem && (
        <article>
          <h2>{poem.title}</h2>
          <h3>{poem.author}</h3>
          <pre>{poem.lines.join('\n')}</pre>
        </article>
      )}
    </div>
  );
}

export default App
