'use client';

import './globals.css';
import { useEffect, useMemo, useState } from 'react';

function useKeyNav({ onPrev, onNext }) {
  useEffect(() => {
    function onKey(e) {
      if (['ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); onNext(); }
      if (['ArrowLeft', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); onPrev(); }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onPrev, onNext]);
}

function Slide({ children }) {
  return (
    <section className="slide">
      {children}
    </section>
  );
}

function Badge({ children }) {
  return <span className="badge">{children}</span>;
}

function Progress({ value }) {
  return (
    <div className="progress" aria-label={`Progress ${Math.round(value)}%`}>
      <span style={{ width: `${value}%` }} />
    </div>
  );
}

export default function Page() {
  const slides = useMemo(() => [
    {
      title: 'GEM ? A concise overview',
      body: (
        <>
          <div className="kicker">Presentation</div>
          <h1>GEM ? A concise overview</h1>
          <p>
            A fast, practical introduction to GEM: what it is, why it matters, how it works,
            and how to use it effectively.
          </p>
          <div style={{ display: 'flex', gap: 12, marginTop: 12, flexWrap: 'wrap' }}>
            <Badge>Use ? / ? to navigate</Badge>
            <Badge>Press P to print / PDF</Badge>
          </div>
        </>
      )
    },
    {
      title: 'What is GEM?',
      body: (
        <>
          <h2>What is GEM?</h2>
          <p>
            GEM stands for Global Entrepreneurship Monitor ? the world?s most comprehensive
            ongoing study of entrepreneurship ecosystems, entrepreneurial attitudes, and
            early-stage activity across countries.
          </p>
          <ul>
            <li>Launched in 1999; over 120 economies covered historically</li>
            <li>Two core instruments: Adult Population Survey (APS) and National Expert Survey (NES)</li>
            <li>Produces comparable indicators, trends, and policy-relevant insights</li>
          </ul>
        </>
      )
    },
    {
      title: 'Why GEM matters',
      body: (
        <>
          <h2>Why GEM matters</h2>
          <div className="grid">
            <div>
              <p><strong>Policy</strong>: Identify bottlenecks across finance, culture, regulation, and education.</p>
              <ul>
                <li>Benchmark entrepreneurial ecosystem performance</li>
                <li>Prioritize interventions and measure impact</li>
              </ul>
            </div>
            <div>
              <p><strong>Investors & Support Orgs</strong>: Spot emerging opportunity and readiness signals.</p>
              <ul>
                <li>Assess pipeline health and risk drivers</li>
                <li>Complement firm-level data with macro indicators</li>
              </ul>
            </div>
          </div>
        </>
      )
    },
    {
      title: 'How GEM works',
      body: (
        <>
          <h2>How GEM works (at a glance)</h2>
          <ul>
            <li><strong>APS:</strong> Representative survey of adults on attitudes and behaviors</li>
            <li><strong>NES:</strong> Expert assessments of ecosystem framework conditions</li>
            <li><strong>Comparability:</strong> Harmonized instruments enable cross-country trends</li>
            <li><strong>Outputs:</strong> Indicators, country reports, thematic insights</li>
          </ul>
        </>
      )
    },
    {
      title: 'Core indicators',
      body: (
        <>
          <h2>Core indicators you will see</h2>
          <ul>
            <li>Perceived opportunities, capabilities, and fear of failure</li>
            <li>TEA: Total early-stage entrepreneurial activity</li>
            <li>Established business ownership rate</li>
            <li>Motivations: necessity vs. opportunity-driven entrepreneurship</li>
            <li>NES framework conditions (finance, market dynamics, culture, education, etc.)</li>
          </ul>
        </>
      )
    },
    {
      title: 'Reading results',
      body: (
        <>
          <h2>How to read results</h2>
          <ul>
            <li>Compare within peer groups (region, income level) first</li>
            <li>Track multi-year trends; avoid overreacting to single-year noise</li>
            <li>Blend APS (demand/attitudes) with NES (enablers) for diagnosis</li>
          </ul>
        </>
      )
    },
    {
      title: 'Use cases',
      body: (
        <>
          <h2>Typical use cases</h2>
          <div className="grid">
            <div>
              <ul>
                <li>National strategy design and ecosystem roadmaps</li>
                <li>Program targeting (access to finance, skills, culture)</li>
                <li>Monitoring and evaluation of policy impact</li>
              </ul>
            </div>
            <div>
              <ul>
                <li>Investor theses informed by macro entrepreneurial activity</li>
                <li>Academic research and cross-country analysis</li>
                <li>Regional development and city competitiveness</li>
              </ul>
            </div>
          </div>
        </>
      )
    },
    {
      title: 'Limitations',
      body: (
        <>
          <h2>Key limitations to keep in mind</h2>
          <ul>
            <li>Survey-based: subject to perception and sampling variability</li>
            <li>Lagging indicators relative to fast-moving sectors</li>
            <li>Country-level aggregation can mask subnational differences</li>
          </ul>
        </>
      )
    },
    {
      title: 'Implementation tips',
      body: (
        <>
          <h2>Implementation tips</h2>
          <ul>
            <li>Start with 3?5 KPIs that align with your strategy</li>
            <li>Combine with admin and firm-level data for depth</li>
            <li>Communicate with clear visuals and peer benchmarks</li>
          </ul>
        </>
      )
    },
    {
      title: 'Further resources',
      body: (
        <>
          <h2>Further resources</h2>
          <p>
            Explore country reports, methodology notes, datasets, and interactive tools at the
            official GEM site.
          </p>
          <p>
            Useful starting point: <a href="https://www.gemconsortium.org/" target="_blank" rel="noreferrer">GEM Consortium</a>
          </p>
        </>
      )
    }
  ], []);

  const [index, setIndex] = useState(0);
  const total = slides.length;
  const progress = ((index + 1) / total) * 100;

  function goNext() { setIndex((i) => Math.min(i + 1, total - 1)); }
  function goPrev() { setIndex((i) => Math.max(i - 1, 0)); }

  useKeyNav({ onPrev: goPrev, onNext: goNext });

  useEffect(() => {
    function onPrintKey(e) {
      if (e.key.toLowerCase() === 'p') { window.print(); }
    }
    window.addEventListener('keydown', onPrintKey);
    return () => window.removeEventListener('keydown', onPrintKey);
  }, []);

  return (
    <main className="deck" role="presentation" aria-roledescription="slide deck">
      <Slide>
        {slides[index].body}
      </Slide>
      <footer className="footer">
        <div className="controls">
          <button className="button" onClick={goPrev} disabled={index === 0} aria-label="Previous slide">? Prev</button>
          <button className="button" onClick={goNext} disabled={index === total - 1} aria-label="Next slide">Next ?</button>
        </div>
        <div style={{ minWidth: 140, textAlign: 'center' }}>{index + 1} / {total}</div>
        <div style={{ flex: 1 }}>
          <Progress value={progress} />
        </div>
      </footer>
    </main>
  );
}
