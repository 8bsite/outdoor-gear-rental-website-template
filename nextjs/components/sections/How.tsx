/** how: four numbered hire steps: Book, Get fitted, Go, Bring it back muddy */
export default function How() {
  return (
    <section id="how" className="how" data-8b-section="how" aria-labelledby="how-title">
      <div className="how-head">
        <h2 id="how-title" className="m-text-2" data-8b-motion="rise" data-8b-split="lines" data-8b-enter="96%">How hire works</h2>
        <p className="how-intro m-text-6" data-8b-motion="fill" data-8b-split="words">Four steps between our shelf and your pitch, and none of them asks for money up front.</p>
      </div>
      <ol className="how-steps" data-8b-items=":scope > li">
        <li className="how-step">
          <span className="how-step__num m-text-5" aria-hidden="true">01</span>
          {" "}
          <h3 className="how-step__title m-text-2" data-8b-motion="rise" data-8b-split="lines" data-8b-enter="96%">Book</h3>
          <p className="how-step__text m-text-7">Choose kit online or ring the shop. We hold it for your dates, and nothing is charged until you collect.</p>
        </li>
        <li className="how-step">
          <span className="how-step__num m-text-5" aria-hidden="true">02</span>
          {" "}
          <h3 className="how-step__title m-text-2" data-8b-motion="rise" data-8b-split="lines" data-8b-enter="96%">Get fitted</h3>
          <p className="how-step__text m-text-7">Twenty minutes in the fitting room: boots on the slope, packs loaded to weight, bags matched to your height.</p>
        </li>
        <li className="how-step">
          <span className="how-step__num m-text-5" aria-hidden="true">03</span>
          {" "}
          <h3 className="how-step__title m-text-2" data-8b-motion="rise" data-8b-split="lines" data-8b-enter="96%">Go</h3>
          <p className="how-step__text m-text-7">Every hire leaves with a route card for the valleys around us and a phone number answered until nine at night.</p>
        </li>
        <li className="how-step">
          <span className="how-step__num m-text-5" aria-hidden="true">04</span>
          {" "}
          <h3 className="how-step__title m-text-2" data-8b-motion="rise" data-8b-split="lines" data-8b-enter="96%">Bring it back muddy</h3>
          <p className="how-step__text m-text-7">Drop it at the counter or the after-hours locker. Cleaning is on us; we only charge for damage beyond a stitch.</p>
        </li>
      </ol>
    </section>
  );
}
