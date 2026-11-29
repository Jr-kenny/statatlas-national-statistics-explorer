// Router and controls for the statistics explorer.
import { COUNTRIES } from './data.js';
import { compareView, overviewView, regionsView, sourcesView, trendsView } from './views.js';

const app = document.querySelector('#app');
const countrySelect = document.querySelector('#countrySelect');
let countryId = 'nigeria';
let metric = 'internet';
let fromYear = 2019;
let regionQuery = '';
let regionSort = 'population';
let regionDirection = -1;
let compareLeft = 'nigeria';
let compareRight = 'kenya';

countrySelect.innerHTML = COUNTRIES.map((c) => `<option value="${c.id}">${c.name}</option>`).join('');
countrySelect.value = countryId;
countrySelect.addEventListener('change', () => {
  countryId = countrySelect.value;
  render();
});

function countryById(id) {
  return COUNTRIES.find((c) => c.id === id) || COUNTRIES[0];
}

function markNav(route) {
  document.querySelectorAll('.nav a').forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#/${route}`));
}

function render() {
  const route = (location.hash.replace('#/', '') || 'overview').split('?')[0];
  const country = countryById(countryId);
  markNav(route);
  if (route === 'trends') {
    app.innerHTML = trendsView(country, metric, fromYear);
    document.querySelector('#metricSelect').addEventListener('change', (e) => { metric = e.target.value; render(); });
    document.querySelector('#fromYear').addEventListener('input', (e) => { fromYear = Number(e.target.value); render(); });
  } else if (route === 'regions') {
    app.innerHTML = regionsView(country, regionQuery, regionSort, regionDirection);
    document.querySelector('#regionSearch').addEventListener('input', (e) => { regionQuery = e.target.value; render(); const el = document.querySelector('#regionSearch'); el.focus(); el.setSelectionRange(el.value.length, el.value.length); });
    document.querySelectorAll('[data-sort]').forEach((b) => b.addEventListener('click', () => {
      if (regionSort === b.dataset.sort) regionDirection *= -1;
      else { regionSort = b.dataset.sort; regionDirection = regionSort === 'name' ? 1 : -1; }
      render();
    }));
  } else if (route === 'compare') {
    const left = countryById(compareLeft);
    const right = countryById(compareRight);
    app.innerHTML = compareView(left, right);
    document.querySelector('#compareLeft').addEventListener('change', (e) => { compareLeft = e.target.value; render(); });
    document.querySelector('#compareRight').addEventListener('change', (e) => { compareRight = e.target.value; render(); });
    document.querySelector('#downloadCsv').addEventListener('click', () => {
      const rows = [['indicator', left.name, right.name], ['population_millions', left.population, right.population], ['gdp_per_capita_usd', left.gdpPerCapita, right.gdpPerCapita], ['life_expectancy_years', left.lifeExpectancy, right.lifeExpectancy], ['internet_percent', left.internet, right.internet]];
      const blob = new Blob([rows.map((r) => r.join(',')).join('\n')], { type: 'text/csv' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'statatlas-comparison.csv';
      a.click();
      URL.revokeObjectURL(a.href);
    });
  } else if (route === 'sources') {
    app.innerHTML = sourcesView();
  } else {
    app.innerHTML = overviewView(country);
  }
}

window.addEventListener('hashchange', render);
render();
