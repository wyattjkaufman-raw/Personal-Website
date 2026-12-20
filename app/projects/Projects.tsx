"use client";

import { useState } from "react";
import { useFragment } from "../components/useFragment";

const projects = [
  {
    id: "networthy",
    name: "Networthy",
    category: "Personal finance",
    question: "A place to plan for your first big financial goal.",
    description: "I built Networthy for people figuring out what to do with their money for the first time. Pick a goal and see how changing your monthly savings, timeline or fees affects the result.",
    example: "The guides and calculators are free. Your numbers stay in your browser.",
    demo: WebsitePreview,
  },
  {
    id: "strana",
    name: "Strana",
    category: "Consulting software",
    question: "Can a studio raise its rates and still come out ahead?",
    description: "I built Strana so consultants and their clients can test a decision together, save the forecast, and compare it with what actually happens.",
    example: "In this example, a studio raises its rates by 5%. Move the slider to see when a drop in sales volume wipes out the gain.",
    demo: Pricing,
  },
  {
    id: "shortcut",
    name: "Shortcut Test",
    category: "Seattle prototype",
    question: "Does an AI draft still save time after someone checks it?",
    description: "This prototype compares three ways to prepare a price quote for a Seattle venue. Each quote has to include every required fee to pass.",
    example: "This example assumes a two-minute AI draft. Change the review time to see when a checklist becomes faster.",
    demo: Review,
  },
  {
    id: "waitlist",
    name: "Waitlist",
    category: "Seattle prototype",
    question: "Does a full waitlist justify adding another class?",
    description: "I built this prototype to see how much demand a cycling studio could count on. One rider can join two lists, take another class, or already have an unlimited pass.",
    example: "These 18 sample bookings come from 12 riders. Change how close another class has to be to count as a substitute.",
    demo: Demand,
  },
];

export function Projects() {
  const fragment = useFragment();
  const project = projects.find(item => item.id === fragment) ?? projects[0];
  const Demo = project.demo;
  return (
    <>
      <nav className="filters" aria-label="Select a project">
        {projects.map(({ id, name }) => (
          <a key={id} href={`#${id}`} aria-current={project.id === id ? "true" : undefined}>{name}</a>
        ))}
      </nav>
      <article className="study" key={project.id} aria-labelledby="study-title">
        <div className="study-copy">
          <span className="category">{project.category}</span>
          <h2 id="study-title">{project.name}</h2>
          <p className="lead">{project.question}</p>
          <p>{project.description}</p>
          <p>{project.example}</p>
          {project.id === "networthy" &&
            <a className="action" href="https://networthy.work" target="_blank" rel="noreferrer">Open Networthy</a>}
        </div>
        <div className="demo offset"><Demo /></div>
      </article>
    </>
  );
}

function formatValue(value: number, unit: string) {
  return unit === "$" ? "$" + value.toLocaleString("en-US") : `${value}${unit}`;
}

function Slider({ label, value, unit, min = 0, max, step = 1, update }: {
  label: string; value: number; unit: string; min?: number; max: number; step?: number; update: (value: number) => void;
}) {
  const display = formatValue(value, unit);
  return (
    <div className="slider">
      <label htmlFor="adjust">{label}</label>
      <span>{display}</span>
      <input id="adjust" type="range" min={min} max={max} step={step} value={value}
        aria-valuetext={display} onChange={e => update(e.target.valueAsNumber)} />
    </div>
  );
}

const dollars = new Intl.NumberFormat("en-US", {
  style: "currency", currency: "USD", maximumFractionDigits: 0, signDisplay: "exceptZero",
});

// Evergreen Studio's monthly example. Fixed costs cancel in the difference.
function profitChange(loss: number) {
  const revenue = 128400;
  const variableCosts = 55500;
  return (revenue * 1.05 - variableCosts) * (1 - loss / 100) - (revenue - variableCosts);
}

function Pricing() {
  const [loss, setLoss] = useState(2);
  const max = 12;
  const x = (n: number) => 12 + 456 * n / max;
  const y = (n: number) => 144 - profitChange(n) / 54;
  return (
    <section className="experiment" aria-label="Strana pricing example">
      <p>Change in monthly operating profit</p>
      <output htmlFor="adjust">{dollars.format(profitChange(loss))}</output>
      <svg className="plot" viewBox="0 0 480 220" aria-hidden="true">
        <defs>
          <linearGradient id="wash" x2="0" y2="1">
            <stop stopColor="#b6a3ff" stopOpacity=".24"/>
            <stop offset="1" stopColor="#b6a3ff" stopOpacity="0"/>
          </linearGradient>
        </defs>
        <path d={`M12 ${y(0)} L468 ${y(max)} V220H12Z`} fill="url(#wash)" />
        <path d="M12 144H468" stroke="#9a9aa5" strokeDasharray="3 5" />
        <text x="12" y="136" fill="#ceced4" fontSize="13">Break-even</text>
        <path d={`M12 ${y(0)} L468 ${y(max)}`} stroke="var(--iris)" strokeWidth="2" />
        <path d={`M${x(loss)} ${y(loss)}V220`} stroke="var(--iris)" />
        <circle cx={x(loss)} cy={y(loss)} r="6" fill="white" stroke="#000" strokeWidth="1.5" />
      </svg>
      <Slider label="Drop in sales volume" value={loss} max={max} step={0.5} unit="%" update={setLoss} />
      <p className="assumptions">The studio starts with $128,400 in monthly sales and $55,500 in variable costs. Fixed costs and costs per sale stay the same.</p>
    </section>
  );
}

function Networthy() {
  const [monthly, setMonthly] = useState(1000);
  const months = Math.ceil(100000 / monthly);
  const years = Math.floor(months / 12);
  const remainder = months % 12;
  return (
    <section className="experiment" aria-label="Savings example">
      <p>Time to reach $100,000</p>
      <output htmlFor="adjust">{years} yr{remainder > 0 && ` ${remainder} mo`}</output>
      <Bars rows={[["After one year", 12 * monthly], ["After three years", 36 * monthly]]}
        scale={100000} unit="$" />
      <Slider label="Monthly savings" value={monthly} min={250} max={2500} step={50} unit="$" update={setMonthly} />
      <p className="assumptions">Starting from zero with equal monthly deposits and no interest or investment returns.</p>
    </section>
  );
}

function WebsitePreview() {
  const [live, setLive] = useState(true);
  return (
    <>
      <div className="preview-bar">
        <span>{live ? "networthy.work" : "Savings example"}</span>
        <button onClick={() => setLive(!live)}>{live ? "Try calculator" : "Live preview"}</button>
      </div>
      {live ? (
        <div className="website">
          <iframe
            src="https://networthy.work"
            title="Networthy live website preview"
            sandbox="allow-forms allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      ) : <Networthy />}
    </>
  );
}

function Bars({ rows, scale, unit = "" }: { rows: [string, number][]; scale: number; unit?: string }) {
  return (
    <div className="comparisons">
      {rows.map(([name, value]) => (
        <div key={name}>
          <p>{name}<span>{formatValue(value, unit)}</span></p>
          <div className="measure"><div style={{ width: value / scale * 100 + "%" }} /></div>
        </div>
      ))}
    </div>
  );
}

function Review() {
  const [minutes, setMinutes] = useState(3);
  const difference = 7 - (2 + minutes);
  return (
    <section className="experiment" aria-label="Time per quote">
      <p>Time per quote</p>
      <Bars rows={[["By hand", 12], ["Checklist", 7], ["AI and review", 2 + minutes]]} scale={14} unit=" min" />
      <Slider label="Human review time" value={minutes} max={12} unit=" min" update={setMinutes} />
      <p className="assumptions" aria-live="polite">
        {difference === 0 ? "The checklist and AI with review both take seven minutes." :
          `${difference > 0 ? "AI with review" : "The checklist"} saves ${Math.abs(difference)} ${Math.abs(difference) === 1 ? "minute" : "minutes"} per quote compared with ${difference > 0 ? "the checklist" : "AI with review"}.`}
      </p>
    </section>
  );
}

// Minutes to the nearest other check-in, and whether the rider pays per visit.
const riders = [
  [30, true], [45, false], [55, true], [75, true], [85, false], [175, true],
  [240, true], [220, false], [null, false], [null, false], [null, false], [null, true],
] as const;

function Demand() {
  const [windowMinutes, setWindowMinutes] = useState(90);
  const available = riders.filter(([gap]) => gap === null || gap > windowMinutes);
  const paying = available.filter(([, perVisit]) => perVisit).length;
  return (
    <section className="experiment" aria-label="Cycling studio example">
      <p>Potential demand for one extra class</p>
      <Bars rows={[["Waitlist entries", 18], ["Individual riders", riders.length],
        ["No nearby check-in", available.length], ["Possible paid visits", paying]]} scale={18} />
      <Slider label="Substitution window" value={windowMinutes} max={240} step={15} unit=" min" update={setWindowMinutes} />
      <p className="assumptions" aria-live="polite">At $22 per paid visit, the studio could bring in up to ${paying * 22} against $95 in extra costs.</p>
    </section>
  );
}
