import { useState, useEffect, useRef } from 'react'
import './App.css'

function FloatingDecor() {
  return (
    <div className="decor-layer" aria-hidden="true">
      <span className="dh" style={{ top: '6%', left: '8%', animationDelay: '0s', fontSize: '16px', color: '#f9a8bd' }}>♥</span>
      <span className="dh" style={{ top: '12%', right: '12%', animationDelay: '1.4s', fontSize: '12px', color: '#f4b8ca' }}>♥</span>
      <span className="dh" style={{ bottom: '15%', left: '6%', animationDelay: '0.6s', fontSize: '13px', color: '#f7c4d4' }}>♥</span>
      <span className="dh" style={{ bottom: '8%', right: '18%', animationDelay: '2.1s', fontSize: '11px', color: '#f9a8bd' }}>♥</span>
      <span className="dh" style={{ top: '45%', left: '3%', animationDelay: '1.8s', fontSize: '10px', color: '#f4b8ca' }}>♥</span>
      <span className="dh" style={{ top: '30%', right: '4%', animationDelay: '3s', fontSize: '14px', color: '#f7c4d4' }}>♥</span>
      <span className="ds" style={{ top: '4%', left: '28%', animationDelay: '0.5s', fontSize: '11px' }}>✦</span>
      <span className="ds" style={{ top: '18%', right: '6%', animationDelay: '2.3s', fontSize: '9px' }}>✦</span>
      <span className="ds" style={{ bottom: '22%', left: '20%', animationDelay: '1.1s', fontSize: '10px' }}>✦</span>
      <span className="ds" style={{ top: '52%', left: '7%', animationDelay: '0.8s', fontSize: '8px' }}>✦</span>
      <span className="ds" style={{ bottom: '35%', right: '9%', animationDelay: '2.7s', fontSize: '12px' }}>✦</span>
      <span className="dd" style={{ top: '9%', left: '45%', animationDelay: '0.3s' }} />
      <span className="dd" style={{ top: '60%', right: '8%', animationDelay: '1.5s' }} />
      <span className="dd" style={{ bottom: '28%', left: '12%', animationDelay: '2.0s' }} />
      <span className="dd" style={{ top: '25%', left: '88%', animationDelay: '0.9s' }} />
      <span className="dd" style={{ bottom: '40%', left: '90%', animationDelay: '2.5s' }} />
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />
    </div>
  )
}

const TAKEOVER_THRESHOLD = 7

function App() {
  const [noClickCount, setNoClickCount] = useState(0)
  const [hasChosenYes, setHasChosenYes] = useState(false)
  const [catBounce, setCatBounce] = useState(false)
  const yesBtnRef = useRef(null)

  const isTakeover = noClickCount >= TAKEOVER_THRESHOLD

  const handleNo = () => {
    setNoClickCount(prev => prev + 1)
    setCatBounce(true)
    setTimeout(() => setCatBounce(false), 500)
  }

  const handleYes = () => {
    setHasChosenYes(true)
  }

  useEffect(() => {
    if (yesBtnRef.current && !hasChosenYes) {
      yesBtnRef.current.focus({ preventScroll: true })
    }
  }, [noClickCount, hasChosenYes])

  /* ── YES growth: AGGRESSIVE exponential ──
     1.55x wider, 1.35x taller per click.
     By click 5 the button is already ~1200px wide (laptop viewport).
     By click 6 it's ~1900px (way beyond any screen).
     At click 7 → full viewport takeover. */
  const yesWidth  = Math.round(140 * Math.pow(1.55, noClickCount))
  const yesHeight = Math.round(52  * Math.pow(1.35, noClickCount))
  const yesFont   = Math.min(1.1 + noClickCount * 0.25, 3.5)

  /* At clicks 5-6 the button is enormous — use fixed positioning
     so it overlaps everything and actually covers the screen */
  const isFloated = noClickCount >= 5

  /* ── NO shrinks and fades ── */
  const noOpacity = Math.max(1 - noClickCount * 0.14, 0.08)
  const noScale   = Math.max(1 - noClickCount * 0.09, 0.45)
  const noPointer = noClickCount >= 5 ? 'none' : 'auto'

  /* ── Cat grows slightly ── */
  const catSize = Math.min(220 + noClickCount * 14, 400)

  /* ── FINAL STATE: user clicked YES ── */
  if (hasChosenYes) {
    return (
      <div className="scene scene--final">
        <FloatingDecor />
        <div className="final-content">
          <div className="cat-wrap cat-wrap--final pop-in">
            <img src="/cat.gif" alt="cat" className="cat-img" />
          </div>
          <h1 className="final-msg">I knew you'd choose yes hehe 🤭</h1>
          <p className="final-sig">— Junior</p>
        </div>
      </div>
    )
  }

  /* ── TAKEOVER STATE: YES covers entire viewport ── */
  if (isTakeover) {
    return (
      <div className="scene scene--takeover">
        <button
          className="yes-btn yes-btn--takeover"
          ref={yesBtnRef}
          onClick={handleYes}
        >
          YES
        </button>
      </div>
    )
  }

  /* ── NORMAL STATE: cat + question + growing YES ── */
  return (
    <div className="scene scene--main">
      <FloatingDecor />

      <div className="main-col">
        <div
          className={`cat-wrap ${catBounce ? 'cat-bounce' : ''}`}
          style={{ width: catSize, height: catSize }}
        >
          <img src="/start.gif" alt="cat" className="cat-img" />
        </div>

        <h1 className="question">Senior, am I your favourite person?</h1>

        <div className="btn-row">
          <button
            className={`yes-btn ${isFloated ? 'yes-btn--floated' : ''}`}
            ref={yesBtnRef}
            onClick={handleYes}
            style={{
              minWidth: yesWidth,
              minHeight: yesHeight,
              fontSize: `${yesFont}rem`,
            }}
          >
            YES
          </button>
          {!isFloated && (
            <button
              className="no-btn"
              onClick={handleNo}
              style={{
                transform: `scale(${noScale})`,
                opacity: noOpacity,
                pointerEvents: noPointer,
              }}
            >
              NO
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
