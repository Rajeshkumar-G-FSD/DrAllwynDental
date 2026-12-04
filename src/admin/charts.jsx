import { useState } from 'react';

/*
 * Lightweight charts (no library). Single-series → one hue (blue). Thin marks,
 * 4px rounded data ends, hairline solid grid, hover/focus tooltip on every mark,
 * and a screen-reader table for each chart.
 */
const SERIES = '#257de0';
const SERIES_HOVER = '#1b64be';

function niceMax(max) {
  if (max <= 4) return 4;
  const raw = max / 4;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw);
  return step * 4;
}

export function ChartCard({ title, sub, children, className = '' }) {
  return (
    <section className={`card p-5 md:p-6 ${className}`}>
      <h3 className="text-base font-bold text-navy">{title}</h3>
      {sub && <p className="mt-0.5 text-xs text-body">{sub}</p>}
      <div className="mt-5">{children}</div>
    </section>
  );
}

function SrTable({ caption, data, format }) {
  return (
    <table className="sr-only">
      <caption>{caption}</caption>
      <tbody>{data.map((d) => <tr key={d.key}><th scope="row">{d.tipLabel || d.label}</th><td>{format(d.value)}</td></tr>)}</tbody>
    </table>
  );
}

/** Vertical columns over time. data: [{ key, label, tipLabel, value }] */
export function ColumnChart({ data, format = String, axisFormat = format, caption = 'Chart', height = 220 }) {
  const [hoverIndex, setHover] = useState(null);
  // Guard: the data can shrink (e.g. switching to a monthly range) while a bar is hovered.
  const hover = hoverIndex !== null && hoverIndex < data.length ? hoverIndex : null;
  const top = niceMax(Math.max(0, ...data.map((d) => d.value)));
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => f * top);
  const every = Math.max(1, Math.ceil(data.length / 8));
  const total = data.reduce((s, d) => s + d.value, 0);
  if (!total) return <Empty height={height} />;
  return (
    <div className="flex gap-2" style={{ height: height + 22 }}>
      <div className="relative w-12 shrink-0 text-right text-[11px] text-body" style={{ height }} aria-hidden="true">
        {ticks.map((t) => <span key={t} className="absolute right-0 -translate-y-1/2" style={{ bottom: `${(t / top) * 100}%`, transform: 'translateY(50%)' }}>{axisFormat(t)}</span>)}
      </div>
      <div className="relative min-w-0 flex-1">
        <div className="absolute inset-x-0 top-0" style={{ height }} aria-hidden="true">
          {ticks.map((t) => <div key={t} className={`absolute inset-x-0 h-px ${t === 0 ? 'bg-silver-300' : 'bg-silver-200/70'}`} style={{ bottom: `${(t / top) * 100}%` }} />)}
        </div>
        <div className="relative flex items-end" style={{ height, gap: data.length > 40 ? 1 : 2 }} onMouseLeave={() => setHover(null)}>
          {data.map((d, i) => (
            <button
              type="button" key={d.key}
              className="group relative flex h-full min-w-0 flex-1 items-end justify-center focus:outline-none"
              onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)}
              aria-label={`${d.tipLabel || d.label}: ${format(d.value)}`}
            >
              <span className="block w-full max-w-[28px] rounded-t-[4px] transition-colors"
                style={{ height: d.value ? `max(2px, ${(d.value / top) * 100}%)` : 0, background: hover === i ? SERIES_HOVER : SERIES }} />
            </button>
          ))}
          {hover !== null && (
            <div className="pointer-events-none absolute z-10 -translate-x-1/2 whitespace-nowrap rounded-xl bg-navy px-3 py-2 text-xs text-white shadow-card"
              style={{ left: `${((hover + 0.5) / data.length) * 100}%`, bottom: `calc(${(data[hover].value / top) * 100}% + 8px)` }}>
              <span className="block text-white/70">{data[hover].tipLabel || data[hover].label}</span>
              <span className="font-bold">{format(data[hover].value)}</span>
            </div>
          )}
        </div>
        <div className="relative mt-1.5 h-4 text-[10.5px] text-body" aria-hidden="true">
          {data.map((d, i) => (i % every === 0 ? (
            // On narrow screens every other label is hidden so they never collide.
            <span key={d.key} className={`absolute -translate-x-1/2 whitespace-nowrap ${(i / every) % 2 ? 'hidden md:inline' : ''}`} style={{ left: `${((i + 0.5) / data.length) * 100}%` }}>{d.label}</span>
          ) : null))}
        </div>
      </div>
      <SrTable caption={caption} data={data} format={format} />
    </div>
  );
}

/** Ranked horizontal bars with direct value labels. items: [{ key, label, value }] */
export function BarList({ items, format = String, caption = 'Chart', max: maxRows = 8 }) {
  const [hover, setHover] = useState(null);
  let rows = [...items].filter((d) => d.value > 0).sort((a, b) => b.value - a.value);
  if (rows.length > maxRows) {
    const rest = rows.slice(maxRows - 1).reduce((s, d) => s + d.value, 0);
    rows = [...rows.slice(0, maxRows - 1), { key: '__other', label: 'Other', value: rest }];
  }
  if (!rows.length) return <Empty height={120} />;
  const top = rows[0].value;
  const total = rows.reduce((s, d) => s + d.value, 0);
  return (
    <>
      <ul className="space-y-3" aria-hidden="true">
        {rows.map((d) => (
          <li key={d.key} className="grid grid-cols-[minmax(0,9rem)_1fr_auto] items-center gap-3 text-sm sm:grid-cols-[minmax(0,11rem)_1fr_auto]"
            onMouseEnter={() => setHover(d.key)} onMouseLeave={() => setHover(null)} title={`${d.label}: ${format(d.value)} (${Math.round((d.value / total) * 100)}%)`}>
            <span className="truncate text-navy">{d.label}</span>
            <span className="h-3 rounded-r-[4px] bg-ice">
              <span className="block h-full rounded-r-[4px] transition-colors" style={{ width: `${Math.max(2, (d.value / top) * 100)}%`, background: hover === d.key ? SERIES_HOVER : SERIES }} />
            </span>
            <span className="min-w-[3.5rem] text-right font-semibold tabular-nums text-navy">
              {format(d.value)}{hover === d.key && <span className="ml-1 font-normal text-body">· {Math.round((d.value / total) * 100)}%</span>}
            </span>
          </li>
        ))}
      </ul>
      <SrTable caption={caption} data={rows} format={format} />
    </>
  );
}

function Empty({ height }) {
  return <div className="grid place-items-center rounded-2xl bg-ice/50 text-sm text-body" style={{ height }}>No data for this period</div>;
}
