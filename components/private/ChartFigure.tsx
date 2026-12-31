import type { Chart } from "@/lib/private/charts";

type Of<T extends Chart["type"]> = Extract<Chart, { type: T }>;

const number = (n: number) => n.toLocaleString("en-US");

/** Every value is printed on the chart, so nothing depends on hovering or on color. */
export function ChartFigure({ chart }: { chart: Chart }) {
  if (chart.type === "year") return <Year chart={chart} />;
  if (chart.type === "cards") return <Cards chart={chart} />;
  return (
    <figure className="chart">
      {chart.title && <p className="chart-title">{chart.title}</p>}
      <Plot chart={chart} />
      {(chart.note || chart.source) && (
        <figcaption>
          {chart.note && <span className="chart-note">{chart.note}</span>}
          {chart.source && (
            <span className="chart-source">
              Source:{" "}
              {chart.url ? (
                <a href={chart.url} target="_blank" rel="noopener noreferrer">
                  {chart.source}
                </a>
              ) : (
                chart.source
              )}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}

function Plot({ chart }: { chart: Exclude<Chart, { type: "year" | "cards" }> }) {
  switch (chart.type) {
    case "tiles":
      return <Tiles chart={chart} />;
    case "bars":
      return <Bars chart={chart} />;
    case "stack":
      return <Stack chart={chart} />;
    case "people":
      return <People chart={chart} />;
    case "line":
      return <Line chart={chart} />;
    case "table":
      return <Table chart={chart} />;
    case "words":
      return <Words chart={chart} />;
    case "cycle":
      return <Cycle chart={chart} />;
  }
}

function Tiles({ chart }: { chart: Of<"tiles"> }) {
  return (
    <ul className="chart-tiles">
      {chart.items.map((item) => (
        <li key={item.label}>
          <strong>{item.value}</strong>
          <span>{item.label}</span>
        </li>
      ))}
    </ul>
  );
}

function Bars({ chart }: { chart: Of<"bars"> }) {
  const max = chart.max ?? Math.max(...chart.items.map(([, value]) => value));
  return (
    <ul className="chart-bars">
      {chart.items.map(([label, value], i) => (
        <li key={label}>
          <span>{label}</span>
          <span className="chart-bar-row">
            <span className="chart-track">
              <span
                className={chart.highlight === i ? "chart-bar is-accent" : "chart-bar"}
                style={{ width: `${(value / max) * 100}%` }}
              />
            </span>
            <strong>
              {number(value)}
              {chart.suffix}
            </strong>
          </span>
        </li>
      ))}
    </ul>
  );
}

function Stack({ chart }: { chart: Of<"stack"> }) {
  return (
    <>
      <div className="chart-stack" aria-hidden>
        {chart.items.map(([label, percent]) => (
          <span key={label} style={{ flexGrow: percent }} />
        ))}
      </div>
      <ul className="chart-legend">
        {chart.items.map(([label, percent]) => (
          <li key={label}>
            <i aria-hidden />
            <strong>{percent}%</strong>
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

function Person() {
  return (
    <svg viewBox="0 0 20 34" aria-hidden>
      <circle cx="10" cy="6" r="5.5" />
      <path d="M10 13c-5 0-8 3-8 7.5V34h16V20.5C18 16 15 13 10 13Z" />
    </svg>
  );
}

function People({ chart }: { chart: Of<"people"> }) {
  return (
    <>
      <ul className="chart-people">
        {chart.groups.map((group) => (
          <li key={group.label} className={group.accent ? "is-accent" : undefined}>
            <span>{group.label}</span>
            <span className="chart-figures">
              {Array.from({ length: group.count }, (_, i) => (
                <Person key={i} />
              ))}
            </span>
            <strong>{group.count}</strong>
          </li>
        ))}
      </ul>
      <p className="chart-key" aria-hidden>
        <span className="is-accent">
          <Person />
          {chart.key[0]}
        </span>
        <span>
          <Person />
          {chart.key[1]}
        </span>
      </p>
    </>
  );
}

function Line({ chart }: { chart: Of<"line"> }) {
  const W = 290;
  const H = 240;
  const base = H - 30;
  const years = chart.points.map(([year]) => year);
  const first = Math.min(...years);
  const last = Math.max(...years);
  const top = Math.max(...chart.points.map(([, value]) => value));
  const spots = chart.points.map(([year, value], i, all) => ({
    year,
    value,
    x: 16 + ((year - first) / (last - first)) * (W - 32),
    y: base - (value / top) * (base - 50),
    // A low point is labeled below the line, everything else above it.
    below: i > 0 && i < all.length - 1 && value < all[i - 1][1] && value < all[i + 1][1],
  }));
  const all = spots.length - 1;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="chart-line"
      role="img"
      aria-label={chart.points.map(([year, value]) => `${year}: ${value} ${chart.unit}`).join("; ")}
    >
      <line x1="0" x2={W} y1={base} y2={base} className="chart-axis" />
      <polyline points={spots.map((p) => `${p.x},${p.y}`).join(" ")} />
      {spots.map((p, i) => {
        // The line falls toward a middle point from the upper left, so its label tucks in below.
        const beside = i > 0 && i < all && !p.below;
        const anchor = i === 0 ? "start" : p.below ? "middle" : "end";
        const x = p.x + (i === 0 ? -6 : p.below ? 6 : beside ? -10 : 10);
        const y = p.y + (p.below ? 26 : beside ? 17 : -28);
        return (
          <g key={p.year}>
            <circle cx={p.x} cy={p.y} r="5.5" />
            <text x={x} y={y} textAnchor={anchor} className="chart-line-value">
              {p.value}
            </text>
            <text x={x} y={y + 16} textAnchor={anchor}>
              in {p.year}
            </text>
          </g>
        );
      })}
      <text x="0" y={H - 8}>
        {chart.unit}, {first} to {last}
      </text>
    </svg>
  );
}

function Words({ chart }: { chart: Of<"words"> }) {
  return (
    <table className={chart.even ? "chart-words is-even" : "chart-words"}>
      {chart.columns && (
        <thead>
          <tr>
            {chart.columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
      )}
      <tbody>
        {chart.rows.map(([label, text]) => (
          <tr key={label}>
            {chart.even ? <td>{label}</td> : <th scope="row">{label}</th>}
            <td>{text}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Cycle({ chart }: { chart: Of<"cycle"> }) {
  return (
    <div className="chart-cycle">
      <ol>
        {chart.steps.map(([step, result]) => (
          <li key={step}>
            <strong>{step}</strong>
            <span>{result}</span>
          </li>
        ))}
      </ol>
      {/* The line back up from the last step to the first. */}
      <svg viewBox="0 0 24 100" preserveAspectRatio="none" aria-hidden>
        <path d="M0 88H22V12H2" vectorEffect="non-scaling-stroke" />
      </svg>
      <i aria-hidden />
    </div>
  );
}

function Cards({ chart }: { chart: Of<"cards"> }) {
  return (
    <ul className="cards">
      {chart.items.map((item) => (
        <li key={item.title}>
          <h3>{item.title}</h3>
          <p className="cards-lead">{item.lead}</p>
          {item.points.map(([label, text]) => (
            <p key={label}>
              <strong>{label}</strong>
              {text}
            </p>
          ))}
        </li>
      ))}
    </ul>
  );
}

function Year({ chart }: { chart: Of<"year"> }) {
  return (
    <ol className="year">
      {chart.seasons.map((season) => (
        <li key={season.when}>
          <p className="year-when">{season.when}</p>
          <h3>{season.focus}</h3>
          <p className="year-main">
            <strong>{season.main}</strong>
            {season.date && <span>{season.date}</span>}
          </p>
          <ul>
            {season.also.map((event) => (
              <li key={event}>{event}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

function Table({ chart }: { chart: Of<"table"> }) {
  return (
    <table className={chart.wording ? "chart-compare" : undefined}>
      <thead>
        <tr>
          <td />
          {chart.columns.map((column) => (
            <th key={column} scope="col">
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {chart.rows.map(([label, ...values]) => (
          <tr key={label}>
            <th scope="row">{label}</th>
            {values.map((value, i) => (
              <td key={i}>{value}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
