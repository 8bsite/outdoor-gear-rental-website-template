/** faq: a heading with a photo beside six questions and answers in native <details> elements */
export default function Faq() {
  return (
    <section id="faq" className="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="faq-side">
        <h2 id="faq-title" className="m-text-2" data-8b-motion="rise" data-8b-split="lines" data-8b-enter="96%">Questions people ask at the counter</h2>
        <figure className="faq-photo" data-8b-motion="window" data-8b-enter="96%">
          <img src="https://images.unsplash.com/photo-1565257074896-83694ab78bb6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8dHdvJTIwcGVvcGxlJTIwd2lsZCUyMGNhbXBpbmclMjB0ZW50fGVufDF8MHx8fDE3OTE0NjI4MDl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="Two people sitting on a hillside at sunrise beside their tent" width="1600" height="1067" loading="lazy" />
        </figure>
      </div>
      <div className="faq-list" data-8b-items=":scope > details">
        <details className="faq-item m-surface">
          <summary className="m-text-4">Do I need to book?</summary>
          <p className="m-text-7">For weekends from May to September, yes. Midweek we can usually kit you out on the day if you ring first.</p>
        </details>
        <details className="faq-item m-surface">
          <summary className="m-text-4">What if it rains the whole time?</summary>
          <p className="m-text-7">Bring it back wet. Drying and cleaning are part of every hire, and we would rather you didn’t try to dry a tent in a flat.</p>
        </details>
        <details className="faq-item m-surface">
          <summary className="m-text-4">Is there a deposit?</summary>
          <p className="m-text-7">We hold a card when you collect and release it when the kit is back. Nothing is charged before then.</p>
        </details>
        <details className="faq-item m-surface">
          <summary className="m-text-4">What happens if something breaks?</summary>
          <p className="m-text-7">Tell us. Normal wear is on us; we only charge for damage beyond a simple repair, and never more than the item is worth.</p>
        </details>
        <details className="faq-item m-surface">
          <summary className="m-text-4">Can you deliver to a campsite?</summary>
          <p className="m-text-7">Yes, to campsites and huts within twenty miles of the shop, for £15 each way.</p>
        </details>
        <details className="faq-item m-surface">
          <summary className="m-text-4">Can I keep the kit longer?</summary>
          <p className="m-text-7">Ring before your return day and we will extend the hire at the nightly rate, as long as nobody has booked it next.</p>
        </details>
      </div>
    </section>
  );
}
