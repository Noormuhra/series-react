import { useState } from "react";
import Header from "./components/Header.jsx";
import SeriesList from "./components/SeriesList.jsx";
import { platform, series } from "./data/series.js";

function App() {
  const [onlyRunning, setOnlyRunning] = useState(false);
  const [sortByYear, setSortByYear] = useState(false);
  const [savedSeries, setSavedSeries] = useState([]);

  function toggleSave(id) {
  if (savedSeries.includes(id)) {
    setSavedSeries(savedSeries.filter(item => item !== id));
  } else {
    setSavedSeries([...savedSeries, id]);
  }
}
  function toggleRunning() {
  setOnlyRunning(!onlyRunning);
}
let shownSeries = onlyRunning
  ? series.filter(item => !item.ended)
  : series;

if (sortByYear) {
  shownSeries = [...shownSeries].sort(
    (a, b) => a.startYear - b.startYear
  );
}
  function toggleSort() {
  setSortByYear(!sortByYear);
}
  return (
    <>
<Header platform={platform} 
        count={series.length}
        savedCount={savedSeries.length}
/>
      <main className="page">
        <div className="toolbar">
  <button
    className={onlyRunning ? "btn btn--active" : "btn"}
    onClick={toggleRunning}
  >
    רק סדרות משודרות
  </button>

  <button
    className={sortByYear ? "btn btn--active" : "btn"}
    onClick={toggleSort}
  >
    מיון לפי שנה
  </button>
</div>
        <h2 className="page__title">הסדרות ({shownSeries.length})</h2>
         <SeriesList
             series={shownSeries}
             savedSeries={savedSeries}
             toggleSave={toggleSave}
         />
      </main>
    </>
  );
}

export default App;