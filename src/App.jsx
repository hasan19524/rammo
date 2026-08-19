import { useState, useEffect, useRef, useCallback } from 'react'
import './App.css'

/* ═══════════════════════════════════════
   QUESTION DATA — easy to extend
   Each question can have its own GIFs
   ═══════════════════════════════════════ */
const questions = [
  {
    id: 1,
    text: 'Senior, am I your favourite person?',
    questionGif: '/start.gif',
    successGif: '/cat.gif',
  },
  {
    id: 2,
    text: 'Senior, do you miss me? 👀',
    questionGif: '/miss-me.gif',
    successGif: '/peach-cat.gif',
  },
]

/* ═══════════════════════════════════════
   TAKEOVER THRESHOLD
   ═══════════════════════════════════════ */
const TAKEOVER_THRESHOLD = 7

/* ═══════════════════════════════════════
   MAXIMALIST FLOATING DECORATIONS
   Doubled/tripled density for rich look
   ═══════════════════════════════════════ */
function FloatingDecor({ variant }) {
  const hearts = [
    { top: '4%', left: '5%', size: 18, color: '#f4a0b8', delay: '0s' },
    { top: '9%', right: '9%', size: 14, color: '#f7c4d4', delay: '1.2s' },
    { bottom: '11%', left: '4%', size: 15, color: '#f9b4c8', delay: '0.5s' },
    { bottom: '7%', right: '14%', size: 12, color: '#f4a0b8', delay: '2s' },
    { top: '38%', left: '1.5%', size: 11, color: '#f7c4d4', delay: '1.7s' },
    { top: '24%', right: '2.5%', size: 16, color: '#f9b4c8', delay: '2.8s' },
    { top: '68%', left: '9%', size: 10, color: '#f4b8ca', delay: '0.9s' },
    { top: '14%', left: '48%', size: 13, color: '#f7c4d4', delay: '3.2s' },
    { top: '55%', right: '4%', size: 14, color: '#f9b4c8', delay: '1.1s' },
    { bottom: '25%', left: '20%', size: 12, color: '#f4a0b8', delay: '2.5s' },
    { top: '80%', right: '20%', size: 11, color: '#f7c4d4', delay: '0.3s' },
    { top: '30%', left: '12%', size: 15, color: '#f9b4c8', delay: '3.5s' },
    { bottom: '5%', left: '45%', size: 13, color: '#f4b8ca', delay: '1.8s' },
    { top: '60%', left: '2%', size: 10, color: '#f4a0b8', delay: '2.2s' },
    { top: '18%', right: '22%', size: 12, color: '#f7c4d4', delay: '0.7s' },
  ]

  const stars = [
    { top: '2%', left: '22%', size: 12, delay: '0.4s' },
    { top: '19%', right: '4%', size: 10, delay: '2.1s' },
    { bottom: '19%', left: '16%', size: 11, delay: '1s' },
    { top: '53%', left: '4%', size: 9, delay: '0.7s' },
    { bottom: '28%', right: '7%', size: 13, delay: '2.5s' },
    { top: '7%', left: '68%', size: 8, delay: '1.5s' },
    { bottom: '4%', right: '28%', size: 10, delay: '3s' },
    { top: '42%', left: '88%', size: 9, delay: '0.2s' },
    { top: '75%', left: '15%', size: 11, delay: '1.9s' },
    { bottom: '35%', right: '15%', size: 8, delay: '2.7s' },
    { top: '12%', left: '82%', size: 10, delay: '0.6s' },
    { bottom: '42%', left: '6%', size: 9, delay: '3.3s' },
  ]

  const flowers = [
    { top: '7%', right: '24%', size: 16, delay: '0.3s' },
    { bottom: '14%', right: '4%', size: 14, delay: '1.8s' },
    { top: '48%', left: '2%', size: 12, delay: '2.4s' },
    { bottom: '33%', left: '7%', size: 13, delay: '0.6s' },
    { top: '85%', right: '12%', size: 11, delay: '1.3s' },
    { top: '3%', left: '40%', size: 14, delay: '2.9s' },
    { bottom: '8%', right: '35%', size: 12, delay: '0.1s' },
    { top: '65%', right: '3%', size: 13, delay: '2.1s' },
  ]

  const sparkles = [
    { top: '11%', left: '33%', delay: '0.2s' },
    { top: '63%', right: '11%', delay: '1.4s' },
    { bottom: '23%', left: '38%', delay: '2.2s' },
    { top: '33%', right: '18%', delay: '0.8s' },
    { top: '76%', left: '18%', delay: '1.9s' },
    { bottom: '9%', right: '38%', delay: '2.7s' },
    { top: '45%', left: '92%', delay: '0.5s' },
    { top: '88%', left: '40%', delay: '1.1s' },
    { bottom: '45%', right: '6%', delay: '3.1s' },
    { top: '5%', left: '60%', delay: '0.9s' },
    { bottom: '15%', left: '70%', delay: '2.4s' },
    { top: '72%', right: '25%', delay: '1.6s' },
  ]

  const clouds = [
    { top: '5%', left: '12%', width: 80, delay: '0s' },
    { top: '14%', right: '10%', width: 65, delay: '3s' },
    { bottom: '18%', left: '6%', width: 70, delay: '1.5s' },
    { top: '45%', right: '2%', width: 55, delay: '4s' },
    { bottom: '30%', right: '15%', width: 60, delay: '2.5s' },
  ]

  const bows = [
    { top: '16%', left: '3%', size: 14, delay: '0.8s' },
    { bottom: '22%', right: '3%', size: 12, delay: '2.3s' },
    { top: '60%', right: '6%', size: 13, delay: '1.4s' },
    { top: '35%', left: '90%', size: 11, delay: '3.1s' },
  ]

  const ribbons = [
    { top: '92%', left: '10%', size: 10, delay: '0.4s' },
    { top: '2%', right: '35%', size: 9, delay: '2.6s' },
    { bottom: '2%', left: '55%', size: 11, delay: '1.2s' },
  ]

  return (
    <div className="decor-layer" aria-hidden="true">
      {/* Hearts */}
      {hearts.map((h, i) => (
        <span
          key={`h${i}`}
          className="decor-hearts"
          style={{
            top: h.top, left: h.left, right: h.right, bottom: h.bottom,
            animationDelay: h.delay, fontSize: h.size, color: h.color,
          }}
        >
          {variant === 'intro' ? '♡' : '♥'}
        </span>
      ))}

      {/* Stars */}
      {stars.map((s, i) => (
        <span
          key={`s${i}`}
          className="decor-stars"
          style={{
            top: s.top, left: s.left, right: s.right, bottom: s.bottom,
            animationDelay: s.delay, fontSize: s.size,
          }}
        >
          ✦
        </span>
      ))}

      {/* Flowers */}
      {flowers.map((f, i) => (
        <span
          key={`f${i}`}
          className="decor-flowers"
          style={{
            top: f.top, left: f.left, right: f.right, bottom: f.bottom,
            animationDelay: f.delay, fontSize: f.size,
          }}
        >
          ✿
        </span>
      ))}

      {/* Bows */}
      {bows.map((b, i) => (
        <span
          key={`b${i}`}
          className="decor-bows"
          style={{
            top: b.top, left: b.left, right: b.right, bottom: b.bottom,
            animationDelay: b.delay, fontSize: b.size,
          }}
        >
          ♪
        </span>
      ))}

      {/* Ribbons */}
      {ribbons.map((r, i) => (
        <span
          key={`r${i}`}
          className="decor-ribbons"
          style={{
            top: r.top, left: r.left, right: r.right, bottom: r.bottom,
            animationDelay: r.delay, fontSize: r.size,
          }}
        >
          ~
        </span>
      ))}

      {/* Sparkle dots */}
      {sparkles.map((sp, i) => (
        <span
          key={`sp${i}`}
          className="decor-sparkle"
          style={{
            top: sp.top, left: sp.left, right: sp.right, bottom: sp.bottom,
            animationDelay: sp.delay,
          }}
        />
      ))}

      {/* Clouds */}
      {clouds.map((c, i) => (
        <div
          key={`c${i}`}
          className="decor-cloud"
          style={{
            top: c.top, left: c.left, right: c.right, bottom: c.bottom,
            width: c.width, animationDelay: c.delay,
          }}
        />
      ))}

      {/* Soft blobs */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />
      <div className="blob blob-4" />

      {/* Corner decorations */}
      <div className="corner-decor corner-tl">✿ ♡ ✦</div>
      <div className="corner-decor corner-tr">✦ ♡ ✿</div>
      <div className="corner-decor corner-bl">♡ ✦ ♿</div>
      <div className="corner-decor corner-br">✿ ✦ ♡</div>

      {/* Edge pixel strips */}
      <div className="edge-strip edge-strip-top" />
      <div className="edge-strip edge-strip-bottom" />
    </div>
  )
}

/* ═══════════════════════════════════════
   APP
   ═══════════════════════════════════════ */
function App() {
  const [screen, setScreen] = useState('intro')
  const [questionIndex, setQuestionIndex] = useState(0)
  const [noClickCount, setNoClickCount] = useState(0)
  const [hasChosenYes, setHasChosenYes] = useState(false)
  const [catBounce, setCatBounce] = useState(false)
  const [fading, setFading] = useState(false)
  const yesBtnRef = useRef(null)

  const currentQuestion = questions[questionIndex]
  const isTakeover = noClickCount >= TAKEOVER_THRESHOLD
  const isLastQuestion = questionIndex >= questions.length - 1

  /* ── Transition helper ── */
  const transitionTo = useCallback((nextScreen, extra) => {
    setFading(true)
    setTimeout(() => {
      setScreen(nextScreen)
      if (extra) extra()
      setFading(false)
    }, 350)
  }, [])

  /* ── Handlers ── */
  const handleOpen = () => {
    transitionTo('question')
  }

  const handleNo = () => {
    setNoClickCount(prev => prev + 1)
    setCatBounce(true)
    setTimeout(() => setCatBounce(false), 500)
  }

  const handleYes = () => {
    setHasChosenYes(true)
    transitionTo('success')
  }

  const handleNextQuestion = () => {
    setHasChosenYes(false)
    setNoClickCount(0)
    setCatBounce(false)
    transitionTo('question', () => {
      setQuestionIndex(prev => prev + 1)
    })
  }

  /* ── Focus management ── */
  useEffect(() => {
    if (yesBtnRef.current && screen === 'question' && !hasChosenYes) {
      yesBtnRef.current.focus({ preventScroll: true })
    }
  }, [screen, noClickCount, hasChosenYes])

  /* ── YES growth: aggressive exponential ── */
  const yesWidth  = Math.round(140 * Math.pow(1.55, noClickCount))
  const yesHeight = Math.round(52  * Math.pow(1.35, noClickCount))
  const yesFont   = Math.min(1.1 + noClickCount * 0.25, 3.5)
  const isFloated = noClickCount >= 5

  /* ── NO shrinks ── */
  const noOpacity = Math.max(1 - noClickCount * 0.14, 0.08)
  const noScale   = Math.max(1 - noClickCount * 0.09, 0.45)

  /* ── Cat size ── */
  const catSize = Math.min(220 + noClickCount * 14, 400)

  /* ═══════════════════════════════════════
     INTRO SCREEN
     ═══════════════════════════════════════ */
  if (screen === 'intro') {
    return (
      <div className={`scene scene--intro ${fading ? 'scene--fading' : ''}`}>
        <FloatingDecor variant="intro" />
        <div className="intro-content">
          <div className="intro-sparkle-ring" />
          <div className="intro-badge">♡</div>
          <h1 className="intro-title">A little something from your Junior ♡</h1>
          <p className="intro-sub">made just for you</p>
          <button className="btn btn-open" onClick={handleOpen}>
            Open it ♡
          </button>
        </div>
      </div>
    )
  }

  /* ═══════════════════════════════════════
     TAKEOVER: YES covers entire viewport
     ═══════════════════════════════════════ */
  if (screen === 'question' && isTakeover && !hasChosenYes) {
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

  /* ═══════════════════════════════════════
     QUESTION SCREEN
     ═══════════════════════════════════════ */
  if (screen === 'question') {
    return (
      <div className={`scene scene--question ${fading ? 'scene--fading' : ''}`}>
        <FloatingDecor variant="question" />
        <div className="main-col">
          <div
            className={`cat-wrap ${catBounce ? 'cat-bounce' : ''}`}
            style={{ width: catSize, height: catSize }}
          >
            <img src={currentQuestion.questionGif} alt="cat" className="cat-img" />
          </div>

          <h1 className="question">{currentQuestion.text}</h1>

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

  /* ═══════════════════════════════════════
     SUCCESS SCREEN
     ═══════════════════════════════════════ */
  if (screen === 'success') {
    return (
      <div className={`scene scene--success ${fading ? 'scene--fading' : ''}`}>
        <FloatingDecor variant="success" />
        <div className="final-content">
          <div className="cat-wrap cat-wrap--final pop-in">
            <img src={currentQuestion.successGif} alt="cat" className="cat-img" />
          </div>
          <h1 className="final-msg">I knew you'd choose yes hehe 🤭</h1>
          <p className="final-sig">— Junior</p>

          {!isLastQuestion && (
            <button className="btn btn-next" onClick={handleNextQuestion}>
              One more question →
            </button>
          )}
          {isLastQuestion && (
            <p className="final-end">that's all for now ♡</p>
          )}
        </div>
      </div>
    )
  }

  return null
}

export default App
