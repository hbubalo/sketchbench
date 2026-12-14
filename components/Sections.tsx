import { BOARDS, FAQ, LINEUP, PHOTOS, PROJECTS, SPEC_COLUMNS } from "@/lib/content";
import Photo from "./Photo";

/* line-up · 1 screen · picture: the three boards, one tile each (object) */
export function Boards() {
  return (
    <section className="section" id="boards" aria-labelledby="boards-h">
      <div className="wrap">
        <div className="section-head section-head--row">
          <h2 id="boards-h">
            Three boards cover most first projects. <span className="muted">Start with the Uno unless size or pin count decides.</span>
          </h2>
          <a className="link" href="#compare">Compare all six boards</a>
        </div>
        <div className="grid">
          {LINEUP.map((b) => (
            <a className="tile span-4" href="#compare" key={b.name}>
              <div className="tile__media">
                <Photo photo={b.photo} sizes="(max-width: 639px) 342px, (max-width: 1023px) 100vw, 410px" className="" />
              </div>
              <div className="tile__head"><h3>{b.name}</h3></div>
              <p className="tile__facts">{b.facts}</p>
              <p>{b.line}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* comparison-table · 1 screen · no picture (the page's one specs table) */
export function Compare() {
  return (
    <section className="section ground-surface" id="compare" aria-labelledby="compare-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="compare-h">Six boards side by side</h2>
          <p>Logic voltage matters most when you buy sensors: a 3.3 V board needs 3.3 V parts. Click a board to open its datasheet.</p>
        </div>
        <table className="spec-table">
          <thead>
            <tr>
              <th scope="col">Board</th>
              {SPEC_COLUMNS.map((c) => <th scope="col" key={c.key}>{c.label}</th>)}
            </tr>
          </thead>
          <tbody>
            {BOARDS.map((b) => (
              <tr key={b.id} className="spec-row">
                <th scope="row">
                  <a className="spec-row__link" href={b.datasheet} target="_blank" rel="noopener noreferrer">
                    {b.name}
                    <span className="spec-row__cue">Datasheet<span className="spec-row__arrow" aria-hidden="true">↗</span></span>
                    <span className="sr-only"> (PDF, opens in a new tab)</span>
                  </a>
                </th>
                {SPEC_COLUMNS.map((c) => (
                  <td key={c.key} data-label={c.label} className={c.key === "logic" && b.logic === "3.3 V" ? "is-flag" : undefined}>
                    {b[c.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/* split-text-left · 1 screen · picture: the Blink sketch as live code (ui `code`, held still) */
export function Sketch() {
  return (
    <section className="section" id="sketch" aria-labelledby="sketch-h">
      <div className="wrap">
        <div className="grid">
          <div className="span-5 stack-5">
            <h2 id="sketch-h">A sketch is a short C++ file</h2>
            <p className="t-lead">
              Write it in the free Arduino IDE, press Upload, and the board runs it every time it gets
              power. No computer needs to stay connected.
            </p>
            <ul className="rows rows--spec">
              <li><span className="rows__name">setup()</span><span className="rows__value">runs once at power-on</span></li>
              <li><span className="rows__name">loop()</span><span className="rows__value">repeats until power is cut</span></li>
              <li><span className="rows__name">Pin 13</span><span className="rows__value">the Uno’s on-board LED</span></li>
            </ul>
            <p><a className="link" href="#projects">See the first project</a></p>
          </div>
          <div className="frame frame--split frame--lit span-6 start-7">
            <div className="stage stage--fade-br">
              <div className="at-rise to-edge fit" style={{ ["--fit-max" as string]: "420px", ["--w" as string]: "84%", ["--ay" as string]: "56px", ["--ay-sm" as string]: "24px" }}>
                <div className="ui ui-panel ui-code" data-ui="code" data-ui-still="" role="img" aria-label="The Blink sketch: pin 13 is set as an output, then switched on and off once a second">
                  <div className="ui-code__tabs">
                    <span className="ui-code__tab is-on"><i className="ui-code__lang">INO</i>Blink.ino</span>
                    <span className="ui-spacer" />
                    <span className="ui-chip ui-chip--plain ui-code__chip">Uno</span>
                  </div>
                  <pre className="ui-code__pre"><code>
<span className="ui-code__ln" data-n="1"><span className="k">void</span> <span className="f">setup</span>() {"{"}</span>{"\n"}
<span className="ui-code__ln is-mark" data-n="2">  <span className="f">pinMode</span>(<span className="n">13</span>, OUTPUT);</span>{"\n"}
<span className="ui-code__ln" data-n="3">{"}"}</span>{"\n"}
<span className="ui-code__ln" data-n="4"> </span>{"\n"}
<span className="ui-code__ln" data-n="5"><span className="k">void</span> <span className="f">loop</span>() {"{"}</span>{"\n"}
<span className="ui-code__ln" data-n="6">  <span className="f">digitalWrite</span>(<span className="n">13</span>, HIGH);</span>{"\n"}
<span className="ui-code__ln" data-n="7">  <span className="f">delay</span>(<span className="n">1000</span>);  <span className="c">{"// one second"}</span></span>{"\n"}
<span className="ui-code__ln" data-n="8">  <span className="f">digitalWrite</span>(<span className="n">13</span>, LOW);</span>{"\n"}
<span className="ui-code__ln" data-n="9">  <span className="f">delay</span>(<span className="n">1000</span>);</span>{"\n"}
<span className="ui-code__ln" data-n="10">{"}"}</span>
                  </code></pre>
                  <div className="ui-code__hint"><span className="ui-dot" /><span>Done uploading. The LED on pin 13 blinks.</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* dark-band · 1 screen · picture: four builds in order (use) */
export function Projects() {
  return (
    <section className="section ground-inverse" id="projects" aria-labelledby="projects-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="projects-h">Four first projects, in order</h2>
          <p>Each one adds a single new idea: an output, a display, a sensor, then motors.</p>
        </div>
        <div className="grid">
          {PROJECTS.map((p, i) => (
            <article className="tile span-3" key={p.title}>
              <div className="tile__media">
                <Photo photo={p.photo} sizes="(max-width: 639px) 342px, (max-width: 1023px) 50vw, 302px" className="" />
              </div>
              <span className="step-num">{i + 1}</span>
              <div className="tile__head"><h3>{p.title}</h3></div>
              <p className="tile__facts">{p.parts}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const DIAGRAM = {
  layout: "lanes",
  alt: "A temperature reading on pin A0 goes into the Uno, which switches a fan, lights an LED and logs the value over USB.",
  curve: "curve",
  ground: "none",
  motion: { pulse: "none" },
  input: { label: "Sensor", meta: "A0" },
  core: { label: "Uno" },
  lanes: [
    { label: "Fan", meta: "D9", done: true },
    { label: "LED", meta: "D13", done: true },
    { label: "USB log", meta: "9600 baud", done: true },
  ],
};

/* two cards · 1 screen · pictures: a still diagram (diagram) and a home bench (context) */
export function Uses() {
  return (
    <section className="section" id="uses" aria-labelledby="uses-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="uses-h">What a board does in a build</h2>
          <p>Read a sensor, decide, switch something. Most projects are that loop with different parts.</p>
        </div>
        <div className="grid">
          <article className="card card--row card--open m-nolift span-6">
            <h3>Reads inputs and drives outputs</h3>
            <p>One reading on pin A0 can switch a fan, light an LED and log the value to your computer.</p>
            <div className="panel">
              {/* the spec rides in the attribute (React escapes the quotes), not a <script> child React warns about */}
              <div className="dg" data-diagram={JSON.stringify(DIAGRAM)} />
            </div>
          </article>
          <article className="card card--row card--open m-nolift span-6">
            <h3>Proves an idea before a custom circuit</h3>
            <p>Engineers wire a breadboard version first, then design a printed board once it works.</p>
            <div className="panel">
              <Photo photo={PHOTOS.bench} sizes="(max-width: 1023px) 100vw, 628px" />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/* faq · 1 screen · no picture (never next to the table) */
export function Faq() {
  return (
    <section className="section" id="faq" aria-labelledby="faq-h">
      <div className="wrap">
        <div className="grid">
          <div className="span-5 stack-4">
            <h2 id="faq-h">Questions before your first board</h2>
            <p className="muted">The five we hear from people buying a starter kit.</p>
          </div>
          <div className="faq span-6 start-7">
            {FAQ.map((f) => (
              <div className="faq__item" key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
