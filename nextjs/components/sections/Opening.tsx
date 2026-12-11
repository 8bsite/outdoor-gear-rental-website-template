import PausingSection from '@/components/ui/PausingSection';

/** opening: a statement as the h1, a paragraph and a How hire works button on a pale ground beside a framed mountain photo (animation: scene:opening-drift) */
export default function Opening() {
  return (
    <PausingSection id="opening" className="op" data-8b-section="opening" aria-labelledby="op-title">
      <div className="op-track">
        <div className="op-stage">
          <div className="op-window">
            <div className="op-zoom">
              <div className="op-intro">
                <div className="op-drift">
                  <img className="op-photo" src="https://images.unsplash.com/photo-1772266198063-4d7e53d3904f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8c25vd3klMjBtb3VudGFpbiUyMHBlYWslMjBkZWVwJTIwYmx1ZSUyMHNreXxlbnwxfDB8fHwxNzkxNDYyNzMzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=840&amp;q=60" alt="A deep valley between snow-covered peaks under a dark blue sky" width="1600" height="1200" fetchPriority="high" />
                </div>
              </div>
            </div>
            <div className="op-shade" />
          </div>
        </div>
      </div>
      <div className="op-screen op-screen--2">
        <div className="op-copy">
          <h1 id="op-title" className="op-statement m-text-6">We own the tent you would use twice a year, so you don’t have to.</h1>
          <p className="op-body">Our kit goes up the fells most weekends and comes back muddy. Between hires every piece is washed, dried, tested seam by seam and fitted to the next person in the shop on Example Road.</p>
          {" "}
          <a className="m-btn" href="#how">
            <span className="m-btn__label">How hire works</span>
            <span className="m-btn__disc" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" focusable="false">
                <path d="M5 12h13M13 6l6 6-6 6" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </PausingSection>
  );
}
