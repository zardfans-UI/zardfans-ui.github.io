import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLang } from '../LangContext.jsx'
import './UsLuck.css'

const screens = [
  ['login', '登录页', '登入頁', 'Sign in'],
  ['red-lobby', '红色大厅', '紅色大廳', 'Red lobby'],
  ['green-lobby', '绿色大厅', '綠色大廳', 'Green lobby'],
  ['store', '商城', '商城', 'Store'],
  ['redeem-locked', '兑换未解锁', '兌換未解鎖', 'Redeem · Locked'],
  ['redeem-unlocked', '兑换解锁后', '兌換解鎖後', 'Redeem · Unlocked'],
  ['activity', '活动页', '活動頁', 'Events'],
  ['profile', '我的', '我的', 'Profile'],
]

const copy = {
  zh: {
    lead: '美国 Slot 游戏平台视觉升级',
    brief: '项目概览',
    intro: 'US LUCK 是一款面向美国玩家的社交游戏 App。这次改版中，我保留了原有的双币玩法，重新设计了游戏大厅、商城和兑换流程中的视觉层级。',
    theme: '双币大厅',
    themeText: '切换币种时，余额、选中的分类和底部导航同步换色。游戏和入口留在原位，玩家可以接着浏览。',
    gc: '游戏金币', sc: '可兑换奖励',
    compare: '改版对比',
    tabs: ['游戏大厅', '活动页', '我的'],
    changes: [
      ['让游戏封面更突出', '旧版的红色底纹、金色描边和游戏插画都很抢眼。新版把背景压暗，去掉卡片外框，拉开封面间距，只在选中项和关键入口保留高亮。'],
      ['用按钮区分活动状态', '旧版活动按钮统一写着「领取」。新版用不同的颜色和文字区分去参与、进行中、可领取和已领取，玩家在列表里就知道哪些奖励可以领。'],
      ['把功能名称放在同一位置', '旧版图标和文字叠在一起，装饰容易遮住名称。新版把名称统一放在左下角，插画移到右上角，左右两列可以逐行扫读。'],
    ],
    before: '旧版', after: '新版', gallery: '核心页面', map: '完整页面',
    enlarge: '点击图片放大', zoom: '放大细节', fit: '适应屏幕',
  },
  zhHant: {
    lead: '美國 Slot 遊戲平台視覺升級',
    brief: '專案概覽',
    intro: 'US LUCK 是一款面向美國玩家的社交遊戲 App。這次改版中，我保留了原有的雙幣玩法，重新設計了遊戲大廳、商城和兌換流程中的視覺層級。',
    theme: '雙幣大廳',
    themeText: '切換幣別時，餘額、選取的分類與底部導覽同步換色。遊戲和入口留在原位，玩家可以接著瀏覽。',
    gc: '遊戲金幣', sc: '可兌換獎勵',
    compare: '改版對比',
    tabs: ['遊戲大廳', '活動頁', '我的'],
    changes: [
      ['讓遊戲封面更突出', '舊版的紅色底紋、金色描邊和遊戲插畫都很搶眼。新版把背景壓暗，去掉卡片外框，拉開封面間距，只在選取項目和關鍵入口保留高亮。'],
      ['用按鈕區分活動狀態', '舊版活動按鈕統一寫著「領取」。新版用不同的顏色和文字區分去參與、進行中、可領取和已領取，玩家在列表裡就知道哪些獎勵可以領。'],
      ['把功能名稱放在同一位置', '舊版圖示和文字疊在一起，裝飾容易遮住名稱。新版把名稱統一放在左下角，插畫移到右上角，左右兩欄可以逐行掃讀。'],
    ],
    before: '舊版', after: '新版', gallery: '核心頁面', map: '完整頁面',
    enlarge: '點擊圖片放大', zoom: '放大細節', fit: '適應螢幕',
  },
  en: {
    lead: 'A visual refresh for a US slots app',
    brief: 'Overview',
    intro: 'US LUCK is a social slots app for US players. I kept the familiar lobby and two currencies, and redesigned how players browse games, check their balance and track rewards.',
    theme: 'Two currencies',
    themeText: 'The balance, selected category and navigation change color together. Games stay in place so players can pick up where they left off.',
    gc: 'Play credits', sc: 'Redeemable rewards',
    compare: 'Before & after',
    tabs: ['Lobby', 'Events', 'Profile'],
    changes: [
      ['Give the artwork room', 'Red textures and gold frames competed with the game covers. A darker backdrop and wider gaps let the artwork stand out. Highlights now mark selected controls and key actions.'],
      ['Show progress on the button', 'Every event used to say “Claim”. Now the button shows whether players can join, have started, can claim a reward or have already collected it.'],
      ['Line up the labels', 'Icons used to overlap the names of shortcuts. Each name now sits in the lower left, opposite the illustration, so players can scan both columns.'],
    ],
    before: 'Before', after: 'After', gallery: 'Key screens', map: 'All screens',
    enlarge: 'Click to enlarge', zoom: 'Zoom in', fit: 'Fit to screen',
  },
}

const number = i => String(i).padStart(2, '0')
const comparisons = [
  ['06', 1],
  ['05', 6],
  ['04', 7],
]

function Heading({ n, title, subtitle }) {
  const { lang } = useLang()
  return (
    <div className="ul-heading">
      <span className="ul-eyebrow" aria-hidden="true">
        <b>{n}</b>{lang !== 'en' && subtitle}
      </span>
      <h4>{title}</h4>
    </div>
  )
}

function Viewer({ slides, initial, onClose, labels }) {
  const { t } = useLang()
  const [index, setIndex] = useState(initial)
  const [zoom, setZoom] = useState(false)
  const dialog = useRef(null)
  const frame = useRef(null)
  const slide = slides[index]
  const multiple = slides.length > 1
  const step = delta => {
    setZoom(false)
    setIndex(i => (i + delta + slides.length) % slides.length)
  }

  useLayoutEffect(() => {
    const modal = dialog.current
    const trigger = document.activeElement
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    modal.showModal()
    return () => {
      modal.close()
      document.body.style.overflow = previous
      trigger?.focus({ preventScroll: true })
    }
  }, [])

  useLayoutEffect(() => {
    frame.current.scrollTo(0, 0)
  }, [index, zoom])

  return (
    <dialog
      ref={dialog}
      className="lightbox ul-viewer"
      aria-label={slide.label}
      onCancel={onClose}
      onClick={event => {
        if (event.target === event.currentTarget) onClose()
      }}
      onKeyDown={event => {
        if (multiple && event.key === 'ArrowLeft') step(-1)
        if (multiple && event.key === 'ArrowRight') step(1)
      }}
    >
      <div className="ul-viewport" ref={frame} onClick={event => {
        if (event.target === event.currentTarget) onClose()
      }}>
        <button
          className={`ul-image ${slide.map ? 'ul-map' : ''} ${zoom ? 'is-zoomed' : ''}`}
          aria-label={`${slide.label} · ${zoom ? labels.fit : labels.zoom}`}
          onClick={() => setZoom(!zoom)}
        >
          <img src={slide.src} alt={slide.label} />
        </button>
      </div>
      <button className="lb-close" aria-label={t.ui.lightbox.close} onClick={onClose}>✕</button>
      {multiple && <>
        <button className="lb-nav lb-prev" aria-label={t.ui.lightbox.prev} onClick={() => step(-1)}>←</button>
        <button className="lb-nav lb-next" aria-label={t.ui.lightbox.next} onClick={() => step(1)}>→</button>
      </>}
      <div className="ul-counter" aria-live="polite">
        {multiple && <span>{number(index + 1)} / {number(slides.length)}</span>}
        {slide.label}
        <button onClick={() => setZoom(!zoom)}>{zoom ? labels.fit : labels.zoom}</button>
      </div>
    </dialog>
  )
}

export default function UsLuck() {
  const { lang } = useLang()
  const c = copy[lang]
  const [selected, setSelected] = useState(0)
  const [viewer, setViewer] = useState(null)
  const pages = screens.map(([name, zh, zhHant, en]) => ({
    src: `/usluck/screen-${name}.png`, height: 2436, label: { zh, zhHant, en }[lang],
  }))
  const [oldId, newIndex] = comparisons[selected]
  const pair = [
    { src: `/usluck/old-${oldId}-1.jpg`, label: c.before, height: 1400 },
    { ...pages[newIndex], label: c.after },
  ]
  const map = { src: '/usluck/gc-overview-1.jpg', label: c.map, map: true }
  const open = (slides, initial) => setViewer({ slides, initial })

  // This part of the portfolio mounts after the browser's initial hash lookup.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (!['works-usluck', 'usluck-screens'].includes(id)) return
    const frame = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <article className="usluck-case" id="works-usluck" aria-label="US LUCK">
      <header className="ul-cover">
        <div className="ul-cover-copy">
          <span className="ul-eyebrow ul-credit">Mobile UI Design <b>2026</b></span>
          <h3><span>US LUCK</span><em>Social Casino</em></h3>
          <p>{c.lead}</p>
        </div>
        <button className="ul-device" onClick={() => open(pages, 1)} aria-label={pages[1].label}>
          <img src={pages[1].src} width="1125" height="2436" alt="" />
        </button>
        <a className="ul-jump" href="#usluck-screens">{c.gallery} <span aria-hidden="true">↓</span></a>
      </header>

      <section className="ul-brief ul-inset">
        <div>
          <img src="/usluck/brand.webp" width="400" height="288" alt="" />
          <Heading n="01" title={c.brief} subtitle="Overview" />
        </div>
        <p>{c.intro}</p>
      </section>

      <section className="ul-currency ul-inset">
        <div className="ul-currency-copy">
          <Heading n="02" title={c.theme} subtitle="Currency modes" />
          <p>{c.themeText}</p>
        </div>
        <div className="ul-tokens">
          {['gc', 'sc'].map((token, i) => (
            <button key={token} className={`ul-token ul-${token}`} onClick={() => open(pages, i + 1)}>
              <span className="ul-coin">
                <img src={`/usluck/${token}.webp`} alt="" loading="lazy" />
                <img className="ul-spark" src="/usluck/spark.webp" alt="" loading="lazy" />
              </span>
              <b>{token.toUpperCase()}</b>
              <span>{c[token]}</span>
              <span className="ul-balance">
                <img src={pages[i + 1].src} alt={pages[i + 1].label} loading="lazy" />
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="ul-compare ul-inset">
        <div className="ul-compare-text">
          <Heading n="03" title={c.compare} subtitle="Before & after" />
          <div className="ul-options" role="group" aria-label={c.compare}>
            {c.tabs.map((label, i) => (
              <button key={label} aria-pressed={selected === i} onClick={() => setSelected(i)}>{label}</button>
            ))}
          </div>
          <div aria-live="polite">
            <h5>{c.changes[selected][0]}</h5>
            <p>{c.changes[selected][1]}</p>
          </div>
        </div>
        <div className="ul-pair">
          {pair.map((page, i) => (
            <button key={page.src} className="ul-print" onClick={() => open(pair, i)}>
              <img src={page.src} alt={c.tabs[selected]} width={i ? 1125 : 647} height={page.height} loading="lazy" />
              <span className="ul-print-name">{page.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="ul-gallery ul-inset" id="usluck-screens">
        <div className="ul-headline">
          <Heading n="04" title={c.gallery} subtitle="Key screens" />
          <span>{c.enlarge}</span>
        </div>
        <div className="ul-grid">
          {pages.map((page, i) => (
            <button key={page.src} className="ul-print" onClick={() => open(pages, i)}>
              <img src={page.src} width="1125" height={page.height} alt="" loading="lazy" />
              {(i === 3 || i === 4) && (
                <span className={`ul-detail ${i === 3 ? 'ul-pass' : 'ul-progress'}`} aria-hidden="true">
                  <img src={`/usluck/${i === 3 ? 'cart' : 'lock'}.webp`} alt="" loading="lazy" />
                  <span className="ul-detail-crop"><img src={page.src} alt="" loading="lazy" /></span>
                </span>
              )}
              <span className="ul-print-name"><small>{number(i + 1)}</small>{page.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="ul-overview ul-inset">
        <Heading n="05" title={c.map} subtitle="All screens" />
        <button className="ul-map" onClick={() => open([map], 0)}>
          <img src={map.src} width="2400" height="1156" alt={c.map} loading="lazy" />
        </button>
      </section>
      {viewer && <Viewer {...viewer} labels={c} onClose={() => setViewer(null)} />}
    </article>
  )
}
