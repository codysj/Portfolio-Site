"use client";

import { useRef, useState } from "react";
import { meta, bio, tabs, links } from "./content";
import "./column.css";

const ext = (href) => (/^https?:\/\//.test(href) ? { target: "_blank", rel: "noreferrer" } : {});

function Row({ item }) {
  const inner = (
    <>
      <span className="col-row__name">
        <span className="col-row__label">{item.name}</span>
        {item.note && <em>{item.note}</em>}
      </span>
      {item.year && <span className="col-row__year">{item.year}</span>}
    </>
  );
  return (
    <li>
      {item.href ? (
        <a className="col-row" href={item.href} {...ext(item.href)}>{inner}</a>
      ) : (
        <span className="col-row">{inner}</span>
      )}
    </li>
  );
}

/** One-column portfolio in the format of andrewlau.dev, minus the car. */
export default function ColumnPage({ fontClass = "" }) {
  const [active, setActive] = useState(tabs[0].id);
  const tabRefs = useRef([]);

  const onTabKey = (e, i) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (i + step + tabs.length) % tabs.length;
    setActive(tabs[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className={`col ${fontClass}`}>
      <a className="col-skip" href="#col-main">Skip to content</a>

      <div className="col-stage">
        <main className="col-page" id="col-main">
          <header className="col-intro">
            <h1 className="col-name">{meta.name}</h1>
            <p className="col-role">{meta.role}, {meta.school}</p>
            <p className="col-bio">{bio}</p>
          </header>

          <nav className="col-tabs" role="tablist" aria-label="Sections">
            {tabs.map((tab, i) => (
              <button
                key={tab.id}
                ref={(el) => (tabRefs.current[i] = el)}
                className={`col-tab${active === tab.id ? " is-active" : ""}`}
                type="button"
                role="tab"
                id={`col-tab-${tab.id}`}
                aria-controls={`col-panel-${tab.id}`}
                aria-selected={active === tab.id}
                tabIndex={active === tab.id ? 0 : -1}
                onClick={() => setActive(tab.id)}
                onKeyDown={(e) => onTabKey(e, i)}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <div className="col-panels">
            {tabs.map((tab) => (
              <section
                key={tab.id}
                className="col-panel"
                role="tabpanel"
                id={`col-panel-${tab.id}`}
                aria-labelledby={`col-tab-${tab.id}`}
                tabIndex={0}
                hidden={active !== tab.id}
              >
                {tab.groups.map((group) => (
                  <div className="col-group" key={group.label}>
                    {tab.groups.length > 1 && <p className="col-label">{group.label}</p>}
                    <ul>
                      {group.items.map((item) => <Row key={item.name} item={item} />)}
                    </ul>
                  </div>
                ))}
              </section>
            ))}
          </div>

          <nav className="col-links" aria-label="Links">
            {links.map((l) => (
              <a key={l.label} href={l.href} {...ext(l.href)}>{l.label}</a>
            ))}
          </nav>
        </main>
      </div>

      <footer className="col-foot">
        <span>{meta.location}</span>
      </footer>
    </div>
  );
}
