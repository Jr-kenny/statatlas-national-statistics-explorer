// Page views for the statistics explorer. Each view returns HTML built from the data module.
import { COUNTRIES, SOURCES } from './data.js';
import { barRows, fmt, lineChart } from './charts.js';

function kpi(label, value, source) {
  return `<article class="card kpi"><div class="label">${label}</div><div class="value">${value}</div><div class="source">${source}</div></article>`;
}

export function overviewView(country) {
  const people = barRows([
    { label: 'Urban share', value: country.urban, display: `${fmt(country.urban)}%` },
    { label: 'Literacy', value: country.literacy, display: `${fmt(country.literacy)}%` },
    { label: 'Internet use', value: country.internet, display: `${fmt(country.internet)}%` }
  ], '#0f766e');
  const economy = barRows([
    { label: 'GDP per capita', value: country.gdpPerCapita, display: `$${fmt(country.gdpPerCapita, 0)}` },
    { label: 'Unemployment', value: country.unemployment * 100, display: `${fmt(country.unemployment)}%` },
    { label: 'Inflation', value: country.inflation * 100, display: `${fmt(country.inflation)}%` }
  ], '#d97706');
  return `
  <section class="hero">
    <div>
      <h1>${country.name} in numbers</h1>
      <p class="lede">Start with the headline figures for ${country.name}, then follow the links to trends, regions and a side-by-side comparison. Capital: ${country.capital}. Currency: ${country.currency}.</p>
      <div class="controls"><a class="button" href="#/trends">See trends</a><a class="button secondary" href="#/compare">Compare countries</a></div>
    </div>
    <aside class="note"><h3>How to read this page</h3><p>Every card names its source family and year. Percentages are shares of the relevant population. Money values are current US dollars unless a card says otherwise.</p></aside>
  </section>
  <section class="kpi-grid" aria-label="Headline figures">
    ${kpi('Population', `${fmt(country.population)}m`, `UN and World Bank, ${country.populationYear}`)}
    ${kpi('GDP per capita', `$${fmt(country.gdpPerCapita, 0)}`, `World Bank national accounts, ${country.gdpYear}`)}
    ${kpi('Life expectancy', `${fmt(country.lifeExpectancy)} yrs`, `World Bank, ${country.lifeYear}`)}
    ${kpi('Internet use', `${fmt(country.internet)}%`, `ITU, ${country.internetYear}`)}
  </section>
  <h2>People and access</h2>
  <section class="grid-2">
    <article class="card"><h3>Who is reached</h3>${people}<p class="source">Urban share ${country.urbanYear}; literacy ${country.literacyYear}; internet use ${country.internetYear}.</p></article>
    <article class="card"><h3>Work and prices</h3>${economy}<p class="source">Unemployment and inflation, ${country.unemploymentYear}. GDP per capita is scaled to the same bar length for reading only.</p></article>
  </section>
  <h2>What to check next</h2>
  <section class="grid-3">
    <article class="card"><h3>Trends</h3><p>Population, internet use and income since 2019, with a year slider.</p><a href="#/trends">Open trends</a></article>
    <article class="card"><h3>Regions</h3><p>Search and sort the largest regions by population and urban share.</p><a href="#/regions">Open regions</a></article>
    <article class="card"><h3>Sources</h3><p>The series behind every figure, so a number can be checked.</p><a href="#/sources">Open sources</a></article>
  </section>`;
}

export function trendsView(country, metric, fromYear) {
  const years = country.series.years;
  const start = Math.max(0, years.indexOf(Number(fromYear)));
  const shownYears = years.slice(start);
  const values = country.series[metric].slice(start);
  const meta = {
    population: ['Population, millions', '#2563eb', 'm'],
    internet: ['Internet use, percent', '#0f766e', '%'],
    gdpPerCapita: ['GDP per capita, US dollars', '#d97706', '']
  }[metric];
  const first = values[0];
  const last = values[values.length - 1];
  const change = first === 0 ? 0 : ((last - first) / first) * 100;
  return `
  <h1>${country.name} trends</h1>
  <p class="lede">Choose a series and a start year. The chart, the change figure and the table update together.</p>
  <div class="controls">
    <label>Series <select id="metricSelect">
      <option value="population" ${metric === 'population' ? 'selected' : ''}>Population</option>
      <option value="internet" ${metric === 'internet' ? 'selected' : ''}>Internet use</option>
      <option value="gdpPerCapita" ${metric === 'gdpPerCapita' ? 'selected' : ''}>GDP per capita</option>
    </select></label>
    <label>From year <input id="fromYear" type="range" min="2019" max="2024" step="1" value="${shownYears[0]}"></label>
    <strong id="fromYearLabel">${shownYears[0]}</strong>
  </div>
  <section class="grid-2">
    <article class="card"><h3>${meta[0]}</h3>${lineChart(shownYears, values, meta[1], meta[2])}<p class="source">Series shown from ${shownYears[0]} to ${shownYears[shownYears.length - 1]}.</p></article>
    <article class="card"><h3>Change over the shown years</h3><div class="kpi"><div class="value">${change >= 0 ? '+' : ''}${fmt(change)}%</div></div><p>From ${fmt(first, metric === 'gdpPerCapita' ? 0 : 1)}${meta[2]} in ${shownYears[0]} to ${fmt(last, metric === 'gdpPerCapita' ? 0 : 1)}${meta[2]} in ${shownYears[shownYears.length - 1]}.</p><table><thead><tr><th>Year</th><th>Value</th></tr></thead><tbody>${shownYears.map((y, i) => `<tr><td>${y}</td><td>${fmt(values[i], metric === 'gdpPerCapita' ? 0 : 1)}${meta[2]}</td></tr>`).join('')}</tbody></table></article>
  </section>`;
}

export function regionsView(country, query, sortKey, direction) {
  const q = query.trim().toLowerCase();
  let rows = country.regions.filter((r) => r[0].toLowerCase().includes(q));
  const keyIndex = sortKey === 'urban' ? 2 : 1;
  rows = [...rows].sort((a, b) => (sortKey === 'name' ? a[0].localeCompare(b[0]) : a[keyIndex] - b[keyIndex]) * direction);
  const total = rows.reduce((sum, r) => sum + r[1], 0);
  return `
  <h1>Regions of ${country.name}</h1>
  <p class="lede">The largest regions in the published table. Search by name, or sort by population and urban share.</p>
  <div class="controls"><label>Search regions <input id="regionSearch" type="search" value="${query.replaceAll('"', '&quot;')}" placeholder="Try Lagos or Cairo"></label><strong>${rows.length} shown, ${fmt(total)}m people in the shown regions</strong></div>
  <article class="card"><table><thead><tr>
    <th><button data-sort="name">Region</button></th>
    <th><button data-sort="population">Population (m)</button></th>
    <th><button data-sort="urban">Urban share (%)</button></th>
    <th>Share of shown total</th></tr></thead>
    <tbody>${rows.map((r) => `<tr><td>${r[0]}</td><td>${fmt(r[1])}</td><td>${r[2]}</td><td>${total ? fmt((r[1] / total) * 100) : '0.0'}%</td></tr>`).join('') || '<tr><td colspan="4">No region matches that search. Clear the search to see the full table.</td></tr>'}</tbody></table>
  <p class="source">Regional population: national census and official estimates, rounded. Urban share is the region urban percentage in the same table.</p></article>`;
}

export function compareView(left, right) {
  const rows = [
    ['Population', `${fmt(left.population)}m (${left.populationYear})`, `${fmt(right.population)}m (${right.populationYear})`],
    ['GDP per capita', `$${fmt(left.gdpPerCapita, 0)} (${left.gdpYear})`, `$${fmt(right.gdpPerCapita, 0)} (${right.gdpYear})`],
    ['Life expectancy', `${fmt(left.lifeExpectancy)} yrs (${left.lifeYear})`, `${fmt(right.lifeExpectancy)} yrs (${right.lifeYear})`],
    ['Literacy', `${fmt(left.literacy)}% (${left.literacyYear})`, `${fmt(right.literacy)}% (${right.literacyYear})`],
    ['Internet use', `${fmt(left.internet)}% (${left.internetYear})`, `${fmt(right.internet)}% (${right.internetYear})`],
    ['Urban share', `${fmt(left.urban)}% (${left.urbanYear})`, `${fmt(right.urban)}% (${right.urbanYear})`],
    ['Unemployment', `${fmt(left.unemployment)}% (${left.unemploymentYear})`, `${fmt(right.unemployment)}% (${right.unemploymentYear})`],
    ['Inflation', `${fmt(left.inflation)}% (${left.inflationYear})`, `${fmt(right.inflation)}% (${right.inflationYear})`]
  ];
  const options = (selected) => COUNTRIES.map((c) => `<option value="${c.id}" ${c.id === selected ? 'selected' : ''}>${c.name}</option>`).join('');
  return `
  <h1>Compare two countries</h1>
  <p class="lede">Pick any two countries. The table keeps each figure beside its year so unlike years are never hidden.</p>
  <div class="controls">
    <label>First country <select id="compareLeft">${options(left.id)}</select></label>
    <label>Second country <select id="compareRight">${options(right.id)}</select></label>
    <button class="button" id="downloadCsv">Download this comparison as CSV</button>
  </div>
  <article class="card"><table><thead><tr><th>Indicator</th><th>${left.name}</th><th>${right.name}</th></tr></thead><tbody>${rows.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table></article>
  <section class="grid-2"><article class="card"><h3>${left.name} internet trend</h3>${lineChart(left.series.years, left.series.internet, '#2563eb', '%')}</article><article class="card"><h3>${right.name} internet trend</h3>${lineChart(right.series.years, right.series.internet, '#be3455', '%')}</article></section>`;
}

export function sourcesView() {
  return `
  <h1>Sources and reading notes</h1>
  <p class="lede">A figure is only useful when it can be checked. These are the series behind the cards, charts and tables.</p>
  <article class="card"><table><thead><tr><th>Indicator</th><th>Source series</th><th>Year shown</th></tr></thead><tbody>${SOURCES.map((s) => `<tr><td>${s[0]}</td><td>${s[1]}</td><td>${s[2]}</td></tr>`).join('')}</tbody></table></article>
  <section class="grid-2">
    <article class="card"><h3>Rounding</h3><p>Population is shown in millions to one decimal. Percentages keep one decimal. GDP per capita is rounded to whole dollars. Rounding can make shares differ by a tenth from a source table.</p></article>
    <article class="card"><h3>Years differ</h3><p>Countries publish on different calendars. StatAtlas never moves a figure to a new year: the year travels with the number in every view and in the CSV download.</p></article>
  </section>`;
}
