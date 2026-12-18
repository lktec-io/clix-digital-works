/**
 * ProjectVisual — the image area of a project card.
 *
 * If the project has a real screenshot (`image`), it is shown in a browser
 * frame. Otherwise a schematic interface illustration is drawn for the kind of
 * system it is. The illustrations carry no text, figures or names on purpose:
 * they show the SHAPE of the product (a ledger, a calendar, a member list) and
 * are labelled "Illustration" so nobody mistakes them for a client screenshot.
 *
 * To replace one with a real capture: put the file in public/images/work/
 * and set `image` (and optionally `imageAlt`) on the project in
 * src/data/projects.js.
 */

const W = 400;
const H = 250;

/* Shared chrome: a sidebar + top bar every plate sits in. */
function Shell({ children, sidebar = true }) {
  return (
    <>
      <rect x="0" y="0" width={W} height={H} className="pv-bg" />
      <rect x="0" y="0" width={W} height="22" className="pv-bar" />
      <circle cx="12" cy="11" r="3" className="pv-dot" />
      <circle cx="22" cy="11" r="3" className="pv-dot" />
      <circle cx="32" cy="11" r="3" className="pv-dot" />
      {sidebar && (
        <>
          <rect x="0" y="22" width="78" height={H - 22} className="pv-side" />
          <rect x="12" y="36" width="44" height="6" rx="2" className="pv-accent" />
          {[58, 74, 90, 106, 122].map((y, i) => (
            <rect key={y} x="12" y={y} width={i === 1 ? 50 : 40} height="5" rx="2" className={i === 1 ? 'pv-line-strong' : 'pv-line'} />
          ))}
        </>
      )}
      {children}
    </>
  );
}

const KINDS = {
  // KPI tiles + bar chart
  dashboard: () => (
    <Shell>
      {[92, 168, 244, 320].map((x, i) => (
        <g key={x}>
          <rect x={x} y="34" width="68" height="40" rx="4" className="pv-card" />
          <rect x={x + 8} y="42" width="28" height="4" rx="2" className="pv-line" />
          <rect x={x + 8} y="54" width={i % 2 ? 36 : 44} height="8" rx="2" className={i === 0 ? 'pv-accent' : 'pv-line-strong'} />
        </g>
      ))}
      <rect x="92" y="84" width="296" height="152" rx="4" className="pv-card" />
      {[40, 62, 48, 80, 70, 96, 88, 110, 76, 120, 104, 128].map((h, i) => (
        <rect key={i} x={106 + i * 23} y={224 - h} width="12" height={h} rx="2" className={`pv-bar-rise ${i === 11 ? 'pv-accent' : i % 3 === 0 ? 'pv-teal' : 'pv-line-strong'}`} style={{ '--i': i }} />
      ))}
    </Shell>
  ),

  // member list with avatars + status pills
  members: () => (
    <Shell>
      <rect x="92" y="34" width="180" height="10" rx="3" className="pv-line-strong" />
      <rect x="318" y="32" width="70" height="16" rx="4" className="pv-accent" />
      {[60, 92, 124, 156, 188, 220].map((y, i) => (
        <g key={y} className="pv-row" style={{ '--i': i }}>
          <rect x="92" y={y - 6} width="296" height="26" rx="4" className={i === 1 ? 'pv-card-hi' : 'pv-card'} />
          <circle cx="108" cy={y + 7} r="7" className={i % 2 ? 'pv-teal' : 'pv-line-strong'} />
          <rect x="124" y={y + 2} width={70 + (i * 13) % 40} height="5" rx="2" className="pv-line-strong" />
          <rect x="230" y={y + 2} width="60" height="5" rx="2" className="pv-line" />
          <rect x="336" y={y} width="40" height="10" rx="3" className={i % 3 === 0 ? 'pv-teal-soft' : 'pv-accent-soft'} />
        </g>
      ))}
    </Shell>
  ),

  // accounting ledger: table + totals strip
  ledger: () => (
    <Shell>
      <rect x="92" y="34" width="140" height="44" rx="4" className="pv-card" />
      <rect x="100" y="44" width="40" height="4" rx="2" className="pv-line" />
      <rect x="100" y="56" width="90" height="10" rx="2" className="pv-accent" />
      <rect x="240" y="34" width="148" height="44" rx="4" className="pv-card" />
      <path d="M250 68 L276 58 L298 62 L322 48 L346 52 L378 40" className="pv-spark" />
      <rect x="92" y="88" width="296" height="148" rx="4" className="pv-card" />
      <rect x="92" y="88" width="296" height="18" className="pv-head" />
      {[116, 134, 152, 170, 188, 206].map((y, i) => (
        <g key={y} className="pv-row" style={{ '--i': i }}>
          <rect x="104" y={y} width="50" height="5" rx="2" className="pv-line" />
          <rect x="170" y={y} width={90 - (i * 11) % 30} height="5" rx="2" className="pv-line-strong" />
          <rect x="330" y={y} width="44" height="5" rx="2" className={i % 2 ? 'pv-teal' : 'pv-line-strong'} />
        </g>
      ))}
      <rect x="300" y="222" width="76" height="6" rx="2" className="pv-accent" />
    </Shell>
  ),

  // loans / savings: donut + accounts list
  finance: () => (
    <Shell>
      <rect x="92" y="34" width="130" height="202" rx="4" className="pv-card" />
      <circle cx="157" cy="100" r="36" className="pv-ring" />
      <circle cx="157" cy="100" r="36" className="pv-ring-fill" pathLength="100" />
      <circle cx="157" cy="100" r="36" className="pv-ring-fill pv-ring-fill--b" pathLength="100" />
      {[160, 178, 196, 214].map((y, i) => (
        <g key={y}>
          <rect x="106" y={y} width="8" height="8" rx="2" className={['pv-accent', 'pv-teal', 'pv-line-strong', 'pv-line'][i]} />
          <rect x="120" y={y + 1} width="56" height="5" rx="2" className="pv-line" />
        </g>
      ))}
      <rect x="230" y="34" width="158" height="202" rx="4" className="pv-card" />
      {[48, 80, 112, 144, 176, 208].map((y, i) => (
        <g key={y} className="pv-row" style={{ '--i': i }}>
          <rect x="242" y={y} width="70" height="5" rx="2" className="pv-line-strong" />
          <rect x="242" y={y + 10} width="44" height="4" rx="2" className="pv-line" />
          <rect x="336" y={y + 2} width="40" height="8" rx="3" className={i === 2 ? 'pv-accent-soft' : 'pv-teal-soft'} />
        </g>
      ))}
    </Shell>
  ),

  // marketing website
  website: () => (
    <Shell sidebar={false}>
      <rect x="20" y="34" width="40" height="8" rx="2" className="pv-accent" />
      {[240, 278, 316].map(x => <rect key={x} x={x} y="36" width="28" height="4" rx="2" className="pv-line" />)}
      <rect x="352" y="32" width="32" height="12" rx="3" className="pv-accent" />
      <rect x="20" y="70" width="190" height="14" rx="3" className="pv-line-strong" />
      <rect x="20" y="92" width="150" height="14" rx="3" className="pv-line-strong" />
      <rect x="20" y="118" width="170" height="5" rx="2" className="pv-line" />
      <rect x="20" y="130" width="130" height="5" rx="2" className="pv-line" />
      <rect x="20" y="150" width="62" height="18" rx="4" className="pv-accent" />
      <rect x="90" y="150" width="62" height="18" rx="4" className="pv-card" />
      <rect x="228" y="62" width="156" height="110" rx="6" className="pv-card-hi" />
      <circle cx="306" cy="117" r="26" className="pv-teal-soft" />
      {[20, 142, 264].map((x, i) => (
        <g key={x} className="pv-row" style={{ '--i': i }}>
          <rect x={x} y="188" width="116" height="48" rx="4" className="pv-card" />
          <rect x={x + 10} y="198" width="16" height="16" rx="3" className={i === 1 ? 'pv-teal' : 'pv-accent-soft'} />
          <rect x={x + 10} y="222" width="70" height="4" rx="2" className="pv-line" />
        </g>
      ))}
    </Shell>
  ),

  // online store: product grid + cart
  store: () => (
    <Shell sidebar={false}>
      <rect x="20" y="34" width="200" height="12" rx="3" className="pv-card" />
      <rect x="352" y="32" width="32" height="16" rx="3" className="pv-accent" />
      {[0, 1, 2, 3, 4, 5].map(i => {
        const x = 20 + (i % 3) * 92;
        const y = 60 + Math.floor(i / 3) * 92;
        return (
          <g key={i} className="pv-row" style={{ '--i': i }}>
            <rect x={x} y={y} width="82" height="84" rx="4" className="pv-card" />
            <rect x={x + 8} y={y + 8} width="66" height="44" rx="3" className={i === 1 ? 'pv-teal-soft' : 'pv-line'} />
            <rect x={x + 8} y={y + 60} width="48" height="4" rx="2" className="pv-line-strong" />
            <rect x={x + 8} y={y + 70} width="26" height="5" rx="2" className="pv-accent" />
          </g>
        );
      })}
      <rect x="300" y="60" width="84" height="176" rx="4" className="pv-card-hi" />
      {[76, 100, 124].map(y => <rect key={y} x="310" y={y} width="64" height="14" rx="3" className="pv-line" />)}
      <rect x="310" y="208" width="64" height="18" rx="4" className="pv-accent" />
    </Shell>
  ),

  // booking calendar
  calendar: () => (
    <Shell>
      <rect x="92" y="34" width="110" height="10" rx="3" className="pv-line-strong" />
      {Array.from({ length: 35 }).map((_, i) => {
        const x = 92 + (i % 7) * 42.5;
        const y = 56 + Math.floor(i / 7) * 36;
        const booked = [3, 8, 9, 15, 17, 22, 26, 30].includes(i);
        const today = i === 16;
        return (
          <rect
            key={i}
            x={x}
            y={y}
            width="38"
            height="32"
            rx="3"
            className={today ? 'pv-accent' : booked ? 'pv-teal-soft pv-row' : 'pv-card'}
            style={booked ? { '--i': i % 6 } : undefined}
          />
        );
      })}
    </Shell>
  ),

  // operations pipeline: stages connected
  pipeline: () => (
    <Shell>
      {[0, 1, 2, 3].map(i => (
        <g key={i}>
          <rect x={92 + i * 75} y="34" width="66" height="202" rx="4" className="pv-card" />
          <rect x={100 + i * 75} y="42" width="34" height="5" rx="2" className="pv-line-strong" />
          {Array.from({ length: 4 - (i % 2) }).map((_, j) => (
            <rect
              key={j}
              x={100 + i * 75}
              y={58 + j * 40}
              width="50"
              height="32"
              rx="3"
              className={`pv-row ${i === 2 && j === 0 ? 'pv-accent-soft' : i === 3 ? 'pv-teal-soft' : 'pv-card-hi'}`}
              style={{ '--i': i + j }}
            />
          ))}
        </g>
      ))}
    </Shell>
  ),

  // document reading: page → extracted fields
  document: () => (
    <Shell sidebar={false}>
      <rect x="30" y="40" width="140" height="190" rx="4" className="pv-paper" />
      {[58, 72, 86, 100, 128, 142, 156, 184, 198].map((y, i) => (
        <rect key={y} x="44" y={y} width={[100, 80, 92, 60, 96, 70, 88, 64, 40][i]} height="5" rx="2" className="pv-ink" />
      ))}
      <rect x="40" y="120" width="120" height="44" rx="3" className="pv-scan" />
      <path d="M182 135 H222" className="pv-flow" />
      <path d="M214 128 L222 135 L214 142" className="pv-flow-head" />
      {[48, 92, 136, 180].map((y, i) => (
        <g key={y} className="pv-row" style={{ '--i': i }}>
          <rect x="236" y={y} width="148" height="36" rx="4" className="pv-card" />
          <rect x="246" y={y + 8} width="36" height="4" rx="2" className="pv-line" />
          <rect x="246" y={y + 19} width={70 + i * 12} height="7" rx="2" className={i === 0 ? 'pv-accent' : 'pv-line-strong'} />
          <circle cx="370" cy={y + 18} r="5" className="pv-teal" />
        </g>
      ))}
    </Shell>
  ),
};

export default function ProjectVisual({ project, eager = false }) {
  if (project.image) {
    return (
      <div className="pv pv--photo">
        <img
          src={project.image}
          srcSet={project.imageSrcSet}
          sizes="(max-width: 768px) 100vw, (max-width: 1240px) 50vw, 600px"
          alt={project.imageAlt || `${project.title} — screenshot`}
          width={project.imageWidth || 1600}
          height={project.imageHeight || 984}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
        />
      </div>
    );
  }

  const Draw = KINDS[project.kind] || KINDS.dashboard;
  return (
    <div className="pv" style={{ '--pv-accent': project.accent || '#3B7DFF' }} aria-hidden="true">
      <svg viewBox={`0 0 ${W} ${H}`} className="pv__svg" preserveAspectRatio="xMidYMid slice" focusable="false">
        <Draw />
      </svg>
      <span className="pv__tag">Illustration</span>
    </div>
  );
}
