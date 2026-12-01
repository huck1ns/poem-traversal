import { useState } from 'react'
import './App.css'
import { usePoem } from './getPoem';

function SearchBox({ search, setSearch, onSubmit, isPending, isVisible}) {
  return (
    <div className="search">
      {isPending ? (
        <h1>Locating...</h1>
      ) : isVisible ? (
        <form onSubmit={onSubmit}>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search for a word..."
          />
          <button type="submit" disabled={isPending}>
            {isPending ? "Searching..." : "Find poem"}
          </button>
        </form>
      ) : <h1>Choose a word.</h1>}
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
                style={{ fontWeight: isWordUsed ? "900" : "normal" }}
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

function ResetButton ({ onButtonClick, pending, visible }) {
  if (pending || !visible) {
    return '';
  }
  return (
    <div>
      <button 
        type="button" 
        className="reset-button" 
        onClick = {() => onButtonClick()}
      >New Search</button>
    </div>

  )
}

function App() {
  const [search, setSearch] = useState('');
  const { mutate, data: poemResult, isPending, isError, error } = usePoem();
  const [isSearchVisible, setIsSearchVisible] = useState(true);

  const runSearch = (term) => {
    setSearch(term);
    mutate(term);
    window.scrollTo({
      top: 0,
      behavior: 'auto',
    });
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    runSearch(search); 
    setIsSearchVisible(false);
  }

  const reset = () => {
    setIsSearchVisible(true);
    setSearch()
    poemResult = "";
  }

  return (
    <div className ="all">
      <SearchBox 
        search={search}
        setSearch={setSearch}
        onSubmit={handleSubmit}
        isPending={isPending}
        isVisible={isSearchVisible}
      />
      <Poem 
        poemResult={poemResult} 
        isError={isError} 
        error={error}
        onWordClick={runSearch}
        wordUsed={search}
        isPending={isPending} 
      />
      <ResetButton 
        onButtonClick={reset}
        pending={isPending}
        visible={!isSearchVisible}
      />
    </div>
    
  );
}

export default App
