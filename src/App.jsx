import { useState } from 'react'
import './App.css'
import { usePoem } from './getPoem';

function SearchBox({ search, setSearch, onSubmit, isPending}) {
  return (
    <div className ="search">
      <form onSubmit={onSubmit}>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search for a word..."
        />
        <button type="submit" disabled={isPending}>
          {isPending ? 'Searching...' : 'Find poem'}
        </button>
      </form>
    </div>
  );
}

function splitPunctuation(word) {
  const [, before = '', core = '', after = ''] =
    word.match(/^([^\p{L}\p{N}]*)(.*?)([^\p{L}\p{N}]*)$/u) || []
  return { before, core, after }
}

function PoemLine({ line, onWordClick, disabled, wordUsed }) {
  const words = line.split(/\s+/).filter(Boolean)

  return (
    <div className ="poem-line">
      {words.map((word, i) => {
        const { before, core, after } = splitPunctuation(word);
        const isWordUsed = wordUsed.toLowerCase() === core.toLowerCase()
        console.log(wordUsed);

        return (
          <span key={i}>
            {before}
            {core ? (
              <button 
                type="button" 
                className="word-button" 
                disabled={disabled} 
                onClick = {() => onWordClick(core)}
                style={{ fontWeight: isWordUsed ? "bold" : "normal" }}
              >{core}</button>
            ) : null}
            {after}{' '}
          </span>
        )
      })}
    </div>
  )
}


function Poem({ poemResult, isError, error, onWordClick, isPending, wordUsed}) {
  const poem = poemResult?.[0];

  return (
    <div>
      {isError && <p>Error: {error.message}</p>}

      {poemResult?.length === 0 && <p>No poems found.</p>}

      {poem && (
        <div className = "poem-container">
          <article className = "poem-and-info">
            <div className = "poem">
              {poem.lines.map((line, i) => (
                <PoemLine
                  key={i}
                  line={line}
                  onWordClick={onWordClick}
                  disabled={isPending}
                  wordUsed={wordUsed}
                />
              ))}
            </div>
            <div className = "auth-title">
              <p>{poem.author}</p>
             <p style={{ fontStyle: 'italic' }}>{poem.title}</p>
            </div>
          </article>
        </div>
      )}
    </div>
  );
}

function App() {
  const [search, setSearch] = useState('');
  const { mutate, data: poemResult, isPending, isError, error } = usePoem();
  const [isSearchVisible, setIsSearchVisible] = useState(true);
  let searchTerm = "";

  const runSearch = (term) => {
    setSearch(term);
    mutate(term);
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    runSearch(search); 
    setIsSearchVisible(false);
  }

  return (
    <div className ="all">
      {isSearchVisible ? (<SearchBox 
        search={search}
        setSearch={setSearch}
        onSubmit={handleSubmit}
        isPending={isPending}
      />
      ) : (<h2>Choose a word to see a new poem.</h2>)}
      {isPending ? <p>Locating...</p> : (<Poem 
        poemResult={poemResult} 
        isError={isError} 
        error={error}
        onWordClick={runSearch}
        wordUsed={search}Fate
        isPending={isPending} 
      />)} 
      <div className ="paperOverlay"></div>
    </div>
    
  );
}

export default App
