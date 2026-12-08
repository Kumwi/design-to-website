import { useEffect, useRef, useState } from 'react'
import lynxHero from './assets/lynx-hero.png'
import divider from './assets/divider.svg'
import lynxLogo from './assets/lynx-logo.svg'
import sectionImage from './assets/section-image.png'
import timelineLynx from './assets/timeline-lynx.png'
import forestBackground from './assets/forest-background.png'
import section4Card1 from './assets/section4/original-card-1.png'
import section4Card2 from './assets/section4/card-5.png'
import section4Card3 from './assets/section4/original-card-3.png'
import section4Card4 from './assets/section4/card-2.png'
import section4Card5 from './assets/section4/card-4.png'
import './App.css'

const menuItems = ['Introduction', 'The Decline', 'The Disappearance', 'The Return', 'The Recovery']
const menuTargets = [
  '#why-this-is-important',
  '#timeline-decline',
  '#timeline-disappearance',
  '#timeline-return',
  '#timeline-recovery',
]

function App() {
  const heroRef = useRef(null)
  const [overlayOffset, setOverlayOffset] = useState(0)

  useEffect(() => {
    const updateOverlay = () => {
      if (!heroRef.current) return
      const rect = heroRef.current.getBoundingClientRect()
      const progress = Math.min(1, Math.max(0, (-rect.top / Math.max(rect.height, 1) - 0.18) / 0.82))
      setOverlayOffset(progress * 745)
    }

    updateOverlay()
    window.addEventListener('scroll', updateOverlay, { passive: true })
    window.addEventListener('resize', updateOverlay)

    return () => {
      window.removeEventListener('scroll', updateOverlay)
      window.removeEventListener('resize', updateOverlay)
    }
  }, [])

  const handleMenuClick = (index) => {
    const target = document.querySelector(menuTargets[index])
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <div className="forest-background" aria-hidden="true">
        <img src={forestBackground} alt="" />
      </div>
      <div className="page-shell">
        <main className="section-one" data-node-id="2297:14" data-name="Section 1">
          <header className="topbar" data-node-id="2297:23">
            <button className="brand" type="button" aria-label="Back to introduction" data-node-id="2297:25">
              <img src={lynxLogo} alt="Canada Lynx logo" />
            </button>
            <nav className="menu" aria-label="Main navigation" data-node-id="2297:26">
              {menuItems.map((item, index) => (
                <button
                  key={item}
                  type="button"
                  aria-current={index === 0 ? 'page' : undefined}
                  onClick={() => handleMenuClick(index)}
                >
                  {item}
                </button>
              ))}
            </nav>
          </header>

          <section className="hero" data-node-id="2297:17" ref={heroRef}>
            <img className="lynx-photo" src={lynxHero} alt="Canada lynx in a snowy forest" data-node-id="2297:15" />
            <div className="hero-overlay" aria-hidden="true" data-node-id="2297:18" style={{ transform: `translateY(-${overlayOffset}px)` }} />

            <div className="hero-content" style={{ transform: `translateY(-${overlayOffset}px)` }}>
              <h1 data-node-id="2297:19"><span>Protecting Wildlife</span><span data-node-id="2297:20">Canada Lynx</span></h1>
              <img className="divider" src={divider} alt="" aria-hidden="true" data-node-id="2297:22" />
              <p data-node-id="2297:21">
                This website is created to raise awareness and to educate others<br />
                on what happened to the Lynx throughout the past decades. Humans<br />
                have gone through trial and error to bring these cats back into<br />
                the local population of Colorado.
              </p>
            </div>
          </section>

          <section className="section-two" data-node-id="2226:617" data-name="Section 2">
            <div className="section-two-content">
              <div className="section-two-copy" data-node-id="2226:77">
                <h2 id="why-this-is-important" data-node-id="2045:21">Why this is important</h2>
                <p data-node-id="2045:23">
                  A bunch of Colorado residents and younger audiences are unaware of the history of the Canada Lynx and the conservation efforts that went forward to help the population of this species. This project explores further into how interactive storytelling, animated maps and designs, and visual timelines can help viewers become aware of the Canada Lynx. This will make the viewer more engaged in their everyday behaviors, in wildlife accessibility, and understanding how certain things behave and operate.
                </p>
              </div>
              <div className="section-two-image" data-node-id="2045:26" data-name="Section Image">
                <img src={sectionImage} alt="Canada lynx resting in grass" />
              </div>
            </div>
          </section>

          <section className="section-three" data-node-id="2226:618" data-name="Section 3">
            <div className="timeline-layout">
              <div className="timeline-track">
                <h1 className="timeline-title">Timeline</h1>
                <article className="timeline-item">
                  <h2 id="timeline-decline">The Decline</h2>
                  <p>Lynx were originally found in high elevation forested areas. However, throughout the 1930’s the Lynx was considered rare and hard to find. By the 1970’s, the lynx became locally extinct. This was due to a plethora of environmental factors, such as habitat degradation and loss. However, humans are mostly to blame for the Lynx’s local extinction, as they hunted them for their fur and pelts, which kept them warm in the winter. Another major factor in the Lynx’s extinction was severe wildfires in the area, which shrank their habitat.</p>
                  <span>The Decline</span>
                </article>
                <article className="timeline-item">
                  <h2 id="timeline-disappearance">The Disappearance</h2>
                  <p>In the late 1800, the Canada lynx was found in many high elevation forests. By 1930, their appearance was considered rare. Trapping and habitat loss contributed to the rapid decline and sightings of the lynx, which lead to the lynx becoming endangered by Colorado. The decline finally left wildlife managers with a difficult question. How can the breeding population become established again?</p>
                  <span>The Disappearance</span>
                </article>
                <article className="timeline-item">
                  <h2 id="timeline-return">The Return</h2>
                  <p>During 1999, Colorado wildlife biologists started to release the Canada lynx into the San Juan mountains. The animals came from Canada and Alaska. Biologists chose the San Juan mountains because they believed that it offered some of the best habitat in the state. From 1999 through 2006, the program released 218 lynx. Researchers tracked where the animals traveled. The official goal was to establish a population that would sustain itself.</p>
                  <span>The Return</span>
                </article>
                <article className="timeline-item">
                  <h2 id="timeline-recovery">The Recovery</h2>
                  <p>The lynx’s next chapter depends on what happens next to its habitat. Canada lynx rely primarily on cold snowy forests with a supply of snowshoe hares. As the climate warms, forest conditions could affect the lynx and the prey. Keeping these forest areas connected also matters due to the size of their habitat and how far they need to roam. There are still challenges moving forward, and biologists are determined to keep them going.</p>
                  <span>The Recovery</span>
                </article>
              </div>
              <div className="timeline-image">
                <img src={timelineLynx} alt="Canada lynx standing in snow" />
              </div>
            </div>
          </section>

          <section className="section-four" data-node-id="2226:639" data-name="Section 4">
            <h2 className="section-four-title">More Links to Lynx</h2>
            <div className="resource-grid">
              <a className="resource-card" href="https://figma.com/exit?url=https%3A%2F%2Fcpw.state.co.us%2Fspecies%2Flynx" target="_blank" rel="noreferrer">
                <img src={section4Card1} alt="Colorado Outdoors lynx link" />
                <span>Colorado Outdoors</span>
              </a>
              <a className="resource-card" href="https://cpw.state.co.us/species/lynx" target="_blank" rel="noreferrer">
                <img src={section4Card2} alt="Canada Lynx link" />
                <span>Canada Lynx <em>(Lynx canadensis)</em></span>
              </a>
              <a className="resource-card" href="https://coloradooutdoorsmag.com/2025/01/23/habitat-challenges-for-lynx/" target="_blank" rel="noreferrer">
                <img src={section4Card3} alt="Lynx Colorado Wildlife link" />
                <span>Lynx - Colorado Wildlife</span>
              </a>
              <a className="resource-card" href="https://besjournals.onlinelibrary.wiley.com/doi/10.1111/j.1365-2664.2010.01805.x" target="_blank" rel="noreferrer">
                <img src={section4Card4} alt="Ecological Society link" />
                <span>Ecological Society</span>
              </a>
              <a className="resource-card" href="https://kool1079.com/canada-lynx-habitat-colorado/" target="_blank" rel="noreferrer">
                <img src={section4Card5} alt="Kool 107.9 link" />
                <span>Kool 107.9</span>
              </a>
            </div>
            <div className="interactive-map">
              <iframe
                src="https://threatenedcolorado.org/map/?species=canada-lynx"
                title="Canada Lynx interactive habitat map"
                loading="eager"
                allow="fullscreen"
              />
            </div>
          </section>
        </main>
      </div>
    </>
  )
}

export default App
