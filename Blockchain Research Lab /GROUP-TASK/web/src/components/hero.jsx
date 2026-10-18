
import { useEffect, useState } from 'react'
import './hero.css'

const WORDS = [
  { text: 'plan', color: 'var(--board)' },
  { text: 'build', color: 'var(--code)' },
  { text: 'discuss', color: 'var(--chat)' },
]

const MODULES = [
  { label: 'Code', hint: 'Repos & pull requests', color: 'var(--code)' },
  { label: 'Board', hint: 'Issues & sprints', color: 'var(--board)' },
  { label: 'Chat', hint: 'Channels & threads', color: 'var(--chat)' },
]

export default function Hero() {
  const [i, setI] = useState(0)

  useEffect(() => {
    const reduce = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (reduce) return

    const id = setInterval(
      () => setI((n) => (n + 1) % WORDS.length),
      2600
    )

    return () => clearInterval(id)
  }, [])

  const word = WORDS[i]

  return (
    <section className="hero">
      <div className="hero-glow hero-glow-purple" />
      <div className="hero-glow hero-glow-cyan" />

      <div className="hero-copy">
        <div className="hero-status">
          <span className="hero-pulse" />
          YOUR TEAM WORKSPACE
          <span className="hero-status-star">✦</span>
        </div>

        <h1 className="hero-title">
          One workspace
          <br />
          to{' '}
          <span className="hero-word-wrap">
            <span
              key={word.text}
              className="hero-word"
              style={{ color: word.color }}
            >
              {word.text}
            </span>
            <span
              className="hero-underline"
              style={{ background: word.color }}
            />
          </span>
          <span className="hero-period">.</span>
        </h1>

        <p className="hero-sub">
          Your code, tasks and conversations,
          <br className="hero-desktop-break" />
          connected in one powerful workspace.
        </p>

        <div className="hero-modules">
          {MODULES.map((m, idx) => (
            <div
              key={m.label}
              className="hero-chip"
              style={{
                '--c': m.color,
                animationDelay: `${0.2 + idx * 0.12}s`,
              }}
            >
              <span className="hero-dot" />
              <span className="hero-chip-text">
                <strong>{m.label}</strong>
                <small>{m.hint}</small>
              </span>
              <span className="hero-chip-arrow">↗</span>
            </div>
          ))}
        </div>
      </div>

      <div className="hero-visual" aria-hidden="true">
        <div className="hero-orbit hero-orbit-one" />
        <div className="hero-orbit hero-orbit-two" />

        <div className="hero-core">
          <div className="hero-core-inner">
            <span className="hero-core-symbol">✳</span>
          </div>
        </div>

        <div className="hero-float hero-float-code">
          <span className="hero-float-icon code-icon">{'{ }'}</span>
          <span>
            <strong>Code</strong>
            <small>Build together</small>
          </span>
          <span className="hero-live-dot" />
        </div>

        <div className="hero-float hero-float-board">
          <span className="hero-float-icon board-icon">▦</span>
          <span>
            <strong>Task board</strong>
            <small>Progress in motion</small>
          </span>
        </div>

        <div className="hero-float hero-float-chat">
          <span className="hero-float-icon chat-icon">✳</span>
          <span>
            <strong>Team chat</strong>
            <small>Ideas connected</small>
          </span>
          <span className="hero-chat-bubbles">•••</span>
        </div>

        <div className="hero-visual-caption">
          <span className="hero-caption-line" />
          EVERYTHING. IN SYNC.
        </div>
      </div>
    </section>
  )
}
