// Small SVG chart helpers. Each chart is drawn from the data module, never from images.
export function lineChart(years, values, color, unit) {
  const width = 640;
  const height = 260;
  const pad = 42;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const x = (i) => pad + (i * (width - pad * 2)) / (values.length - 1);
  const y = (v) => height - pad - ((v - min) / range) * (height - pad * 2);
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const dots = values.map((v, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="4" fill="${color}"><title>${years[i]}: ${v}${unit}</title></circle>`).join('');
  const labels = years.map((yr, i) => `<text x="${x(i).toFixed(1)}" y="${height - 12}" text-anchor="middle" font-size="12" fill="#5b6b82">${yr}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart"><line x1="${pad}" y1="${height - pad}" x2="${width - pad}" y2="${height - pad}" stroke="#e3ddcf"/><polyline points="${points}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round"/>${dots}${labels}<text x="${pad}" y="22" font-size="13" fill="#5b6b82">High ${max}${unit}</text><text x="${pad}" y="${height - pad - 8}" font-size="13" fill="#5b6b82">Low ${min}${unit}</text></svg>`;
}

export function barRows(items, color) {
  const max = Math.max(...items.map((i) => i.value));
  return items.map((i) => `<div class="bar-row"><span>${i.label}</span><span class="bar-track"><span class="bar-fill" style="display:block;width:${Math.max(2, (i.value / max) * 100).toFixed(1)}%;background:${color}"></span></span><strong>${i.display}</strong></div>`).join('');
}

export function fmt(value, digits = 1) {
  return Number(value).toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}
