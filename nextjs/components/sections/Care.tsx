/** care: six care checks as a horizontal track of panels, each with a tick, a sentence and a photo (animation: scene:care-track) */
export default function Care() {
  return (
    <section id="care" className="care" data-8b-section="care" aria-labelledby="care-title">
      <div className="care-pin">
        <div className="care-head">
          <h2 id="care-title" className="m-text-2" data-8b-motion="rise" data-8b-split="lines" data-8b-enter="96%">Between every hire, the same six checks.</h2>
          <p className="care-intro m-text-7">Nothing goes back on the shelf until it passes all six. Each piece carries a card with the date and the initials of whoever checked it.</p>
        </div>
        <ol className="care-track" data-8b-items=":scope > li">
          <li className="care-panel care-panel--photo m-surface">
            <span className="care-tick" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" focusable="false">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            {" "}
            <p className="care-step m-text-5">Check 1 of 6</p>
            <h3 className="m-text-6">Washed</h3>
            <p className="m-text-7">Tents rinsed, bags and shells washed with a technical cleaner, boots scrubbed and waxed.</p>
            <div className="care-photo">
              <img src="https://images.unsplash.com/photo-1646060389308-6fa76f41ab92?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bXVkZHklMjBoaWtpbmclMjBib290cyUyMHdhc2hpbmd8ZW58MXwwfHx8MTc5MTQ2NTg5MXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" alt="Muddy walking boots standing in a shallow stream" width="1000" height="667" loading="lazy" />
            </div>
          </li>
          <li className="care-panel care-panel--photo m-surface">
            <span className="care-tick" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" focusable="false">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            {" "}
            <p className="care-step m-text-5">Check 2 of 6</p>
            <h3 className="m-text-6">Dried for two days</h3>
            <p className="m-text-7">Hung in the drying loft for forty-eight hours. Nothing is ever packed away damp.</p>
            <div className="care-photo">
              <img src="https://images.unsplash.com/photo-1746824104470-3a57228b1780?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8dGVudCUyMGRyeWluZyUyMHN1bnxlbnwxfDB8fHwxNzkxNDYyODM5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" alt="A tent glowing in low sunlight on a grassy field" width="1600" height="1067" loading="lazy" />
            </div>
          </li>
          <li className="care-panel care-panel--photo m-surface">
            <span className="care-tick" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" focusable="false">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            {" "}
            <p className="care-step m-text-5">Check 3 of 6</p>
            <h3 className="m-text-6">Seams tested</h3>
            <p className="m-text-7">Every tent is pitched in the yard, sprayed with a hose and checked from the inside for drips.</p>
            <div className="care-photo">
              <img src="https://images.unsplash.com/photo-1697293585549-6eb147d2a8f4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Z2FyZGVuJTIwaG9zZSUyMHdhdGVyJTIwc3ByYXl8ZW58MXwwfHx8MTc5MTQ2NjEzMXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" alt="A hand holding a hose that sprays a fan of water" width="1000" height="667" loading="lazy" />
            </div>
          </li>
          <li className="care-panel care-panel--photo m-surface">
            <span className="care-tick" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" focusable="false">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            {" "}
            <p className="care-step m-text-5">Check 4 of 6</p>
            <h3 className="m-text-6">Zips run end to end</h3>
            <p className="m-text-7">Sliders cleaned, pulls replaced and stiff teeth fixed before they can fail on a ridge.</p>
            <div className="care-photo">
              <img src="https://images.unsplash.com/photo-1785061731121-abd4fb53150e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8emlwcGVyJTIwY2xvc2UlMjB1cCUyMGZhYnJpY3xlbnwxfDB8fHwxNzkxNDY1ODE0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" alt="A close view of a metal zip on blue and brown fabric" width="1000" height="667" loading="lazy" />
            </div>
          </li>
          <li className="care-panel care-panel--photo m-surface">
            <span className="care-tick" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" focusable="false">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            {" "}
            <p className="care-step m-text-5">Check 5 of 6</p>
            <h3 className="m-text-6">Stoves fired</h3>
            <p className="m-text-7">Each stove is lit and its flame checked; seals and jets are replaced every season.</p>
            <div className="care-photo">
              <img src="https://images.unsplash.com/photo-1768146336075-c081a5702c50?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y2FtcGluZyUyMHN0b3ZlJTIwY29va2luZyUyMHBvdCUyMG91dGRvb3JzfGVufDF8MXx8fDE3OTE0NjI3ODN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" alt="A man crouching over a lit camping stove outdoors" width="1600" height="2031" loading="lazy" />
            </div>
          </li>
          <li className="care-panel care-panel--photo m-surface">
            <span className="care-tick" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" focusable="false">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            {" "}
            <p className="care-step m-text-5">Check 6 of 6</p>
            <h3 className="m-text-6">Repaired in the workroom</h3>
            <p className="m-text-7">Small tears are patched and re-taped the same week. Whatever we cannot trust, we retire.</p>
            <div className="care-photo">
              <img src="https://images.unsplash.com/photo-1641320197434-6ae0ca235048?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8c2V3aW5nJTIwcmVwYWlyJTIwZmFicmljJTIwaGFuZHN8ZW58MXwwfHx8MTc5MTQ2Mjg0MXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" alt="Hands guiding fabric through a sewing machine" width="1600" height="1066" loading="lazy" />
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
