import React, { useEffect, useState } from 'react';
import { FiEye, FiPieChart, FiFileText, FiTrendingUp, FiBell, FiMoon, FiSearch, FiList } from 'react-icons/fi';
import { fetchMultipleQuotes } from '../services/finnhub';
import '../styles/landing.css';

const CARDS = [
  { icon: FiEye, title: 'Watchlist', text: 'Keep the stocks you care about in one table with their latest price and daily change.' },
  { icon: FiPieChart, title: 'Portfolio', text: 'See your portfolio value over time and how your money is split.' },
  { icon: FiFileText, title: 'Market news', text: 'Read current market headlines without leaving your dashboard.' },
];

const TOOLS = [
  { icon: FiList, title: 'Trade log', text: 'Record your own buys and sells.' },
  { icon: FiSearch, title: 'Search', text: 'Find a stock or trade quickly.' },
  { icon: FiBell, title: 'Alerts', text: 'Preview price alerts with sample data.' },
  { icon: FiMoon, title: 'Dark mode', text: 'Switch themes from the top bar.' },
];

const STEPS = [
  { title: 'Sign in', text: 'This is a demo login, so no real account is created.' },
  { title: 'Check the market', text: 'See index ETFs, top movers and headlines on your dashboard.' },
  { title: 'Log your trades', text: 'Add buys and sells. They stay saved in this browser.' },
];

const FAQS = [
  { q: 'Is the price data real?', a: 'Quotes and news come from the Finnhub API. Some portfolio figures, charts and alerts use sample data.' },
  { q: 'Where is my data saved?', a: 'In your browser’s local storage. It does not sync to other devices.' },
  { q: 'Can I buy stocks here?', a: 'No. Stock Vision is a demo for tracking and learning, not a broker.' },
  { q: 'What is it built with?', a: 'React, Vite, Bootstrap, Recharts and Framer Motion.' },
];

// Decorative candlesticks: [x, wickTop, wickBottom, bodyTop, bodyHeight]
const CANDLES = [
  [20, 190, 290, 215, 50], [70, 170, 265, 185, 55], [120, 180, 270, 200, 45],
  [170, 130, 235, 150, 65], [220, 120, 200, 135, 40], [270, 135, 225, 155, 50],
  [320, 80, 185, 100, 65], [370, 55, 145, 70, 55], [420, 20, 110, 35, 55],
];

export default function Landing({ onStart }) {
  const [quotes, setQuotes] = useState([]);

  useEffect(() => {
    fetchMultipleQuotes(['AAPL', 'MSFT', 'NVDA', 'AMZN', 'TSLA'])
      .then((data) => setQuotes(data.filter((q) => q.price > 0)))
      .catch(() => setQuotes([]));
  }, []);

  return (
    <div className="lp">
      <header className="lp-hero">
        <nav className="lp-nav lp-wrap">
          <span className="lp-logo"><FiTrendingUp /> Stock Vision</span>
          <a href="#features">Features</a>
          <a href="#tools">Tools</a>
          <button className="lp-btn" onClick={onStart}>Sign in</button>
        </nav>

        <div className="lp-wrap lp-hero-grid">
          <div>
            <h1>See your stocks clearly</h1>
            <p>Live quotes, your watchlist and market news in one calm dashboard.</p>
            <button className="lp-btn" onClick={onStart}>Get started</button>
            <a className="lp-btn lp-btn-outline" href="#features">See features</a>
          </div>
          <svg viewBox="0 0 450 300" aria-hidden="true">
            {CANDLES.map(([x, top, bottom, y, h]) => (
              <g key={x}>
                <line x1={x + 12} x2={x + 12} y1={top} y2={bottom} />
                <rect x={x} y={y} width="24" height={h} rx="4" />
              </g>
            ))}
          </svg>
        </div>

        {quotes.length > 0 && (
          <ul className="lp-ticker lp-wrap" aria-label="Latest quotes">
            {quotes.map((q) => (
              <li key={q.symbol}>
                <b>{q.symbol}</b> ${q.price.toFixed(2)}
                <span className={q.isPositive ? 'up' : 'down'}>
                  {q.isPositive ? '+' : ''}{q.changePercent?.toFixed(2)}%
                </span>
              </li>
            ))}
          </ul>
        )}
      </header>

      <section id="features" className="lp-wrap lp-cards">
        {CARDS.map(({ icon: Icon, title, text }) => (
          <article key={title}>
            <Icon />
            <h3>{title}</h3>
            <p>{text}</p>
            <button className="lp-btn" onClick={onStart}>Open {title.toLowerCase()}</button>
          </article>
        ))}
      </section>

      <section id="tools" className="lp-wrap lp-tools">
        <h2>Everyday tools</h2>
        <div>
          {TOOLS.map(({ icon: Icon, title, text }) => (
            <article key={title}>
              <Icon />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="lp-steps">
        <div className="lp-wrap">
          <h2>How it works</h2>
          <ol>
            {STEPS.map(({ title, text }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="lp-wrap lp-faq">
        <h2>Questions</h2>
        {FAQS.map(({ q, a }) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>

      <footer className="lp-footer">
        <h2>Start tracking your stocks</h2>
        <button className="lp-btn" onClick={onStart}>Get started</button>
        <p>
          Built by Radhika Kapoor. A demo project, not financial advice.{' '}
          <a href="https://github.com/RadhikaKapoor383/Stock-Vision">View on GitHub</a>
        </p>
      </footer>
    </div>
  );
}
