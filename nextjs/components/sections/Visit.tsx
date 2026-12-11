/** visit: a village photo that widens to full width beside a card with shop address, hours, phone, email and buttons (animation: scene:visit-open) */
export default function Visit() {
  return (
    <section id="visit" className="visit" data-8b-section="visit" aria-labelledby="visit-title">
      <div className="visit-frame">
        <div className="visit-zoom">
          <img src="https://images.unsplash.com/photo-1762436959873-4fb060084e84?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c3RvbmUlMjBjb3R0YWdlJTIwdmlsbGFnZSUyMG1vdW50YWluc3xlbnwxfDB8fHwxNzkxNDY0NDM4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A row of white cottages along a village road below golden mountains" width="1600" height="1067" loading="lazy" />
        </div>
      </div>
      <div className="visit-card m-surface">
        <h2 id="visit-title" className="m-text-2">Come and get fitted.</h2>
        <dl className="visit-details">
          <div>
            <dt className="m-text-5">Shop</dt>
            <dd>Example Mill, Example Road, Ambleside, Cumbria LA0 0AA</dd>
          </div>
          <div>
            <dt className="m-text-5">Open</dt>
            <dd>Every day, 8:00 to 18:00. The returns locker is open all night.</dd>
          </div>
          <div>
            <dt className="m-text-5">Phone</dt>
            <dd>
              <a data-8b-placeholder="phone" className="m-link" href="tel:+441530000000">015300 00000</a>
            </dd>
          </div>
          <div>
            <dt className="m-text-5">Email</dt>
            <dd>
              <a data-8b-placeholder="email" className="m-link" href="mailto:hello@kitfell.example">hello@kitfell.example</a>
            </dd>
          </div>
        </dl>
        <div className="visit-actions">
          <a data-8b-placeholder="email" className="m-btn" href="mailto:hello@kitfell.example?subject=Kit%20booking">
            <span className="m-btn__label">Book by email</span>
            <span className="m-btn__disc" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" focusable="false">
                <path d="M5 12h13M13 6l6 6-6 6" />
              </svg>
            </span>
          </a>
          {" "}
          <a data-8b-placeholder="map" className="m-link visit-map" href="https://www.google.com/maps/search/?api=1&amp;query=Ambleside">Get directions</a>
        </div>
      </div>
    </section>
  );
}
