import type { CSSProperties } from 'react';

/** kit: heading with a Reserve kit button beside six kit cards (tents, sleep, packs, cook, boots, shells) with an index of shelves (animation: scene:kit-index) */
export default function Kit() {
  return (
    <section id="kit" className="kit" data-8b-section="kit" aria-labelledby="kit-title" data-index-label="Kit room shelves">
      <div className="kit-grid">
        <div className="kit-head">
          <h2 id="kit-title" className="m-text-2" data-8b-motion="rise" data-8b-split="lines" data-8b-enter="96%">Everything in the kit room, by the night.</h2>
          <p className="kit-intro m-text-7">Six shelves and about four hundred pieces, sized, checked and ready to go. Hire one thing for a night or the whole lot for a fortnight.</p>
          {" "}
          <a className="m-btn" href="#visit">
            <span className="m-btn__label">Reserve kit</span>
            <span className="m-btn__disc" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" focusable="false">
                <path d="M5 12h13M13 6l6 6-6 6" />
              </svg>
            </span>
          </a>
        </div>
        <ol className="kit-cards" data-8b-items=":scope > li">
          <li id="kit-tents" className="kit-card m-surface" style={{ '--kit-kit-tents-rotate-from': "-2.5deg", '--kit-kit-tents-rotate-to': "2.5deg" } as CSSProperties}>
            <div className="kit-card__media">
              <img src="https://images.unsplash.com/photo-1723556142724-c011cc5eddc2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGRvbWUlMjB0ZW50JTIwY2FtcGluZyUyMGdyYXNzfGVufDF8MXx8fDE3OTE0NjI3Nzl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=470&amp;q=60" alt="A red dome tent pitched on open grass below a snowy ridge" width="1600" height="2400" loading="lazy" />
            </div>
            <div className="kit-card__body">
              <h3 className="kit-card__title m-text-4">Tents</h3>
              <p className="m-text-7">One-person shelters to six-berth family tunnels, every one pitched and tested in our yard.</p>
              <p className="kit-card__price m-text-5">From £12 a night</p>
            </div>
            {" "}
            <a className="m-round kit-card__go" href="#visit" aria-label="Reserve a tent">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
                <path d="M5 12h13M13 6l6 6-6 6" />
              </svg>
            </a>
          </li>
          <li id="kit-sleep" className="kit-card m-surface" style={{ '--kit-kit-tents-rotate-from': "2.5deg", '--kit-kit-tents-rotate-to': "-2.5deg" } as CSSProperties}>
            <div className="kit-card__media">
              <img src="https://images.unsplash.com/photo-1784813488936-d28a470134c0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8c2xlZXBpbmclMjBiYWclMjBpbnNpZGUlMjB0ZW50JTIwbW9ybmluZ3xlbnwxfDF8fHwxNzkxNDYyNzgwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=470&amp;q=60" alt="A blue sleeping bag inside an open tent looking out over mountains" width="1600" height="2400" loading="lazy" />
            </div>
            <div className="kit-card__body">
              <h3 className="kit-card__title m-text-4">Sleep</h3>
              <p className="m-text-7">Three-season and winter bags in two lengths, with inflatable or closed-cell mats.</p>
              <p className="kit-card__price m-text-5">From £6 a night</p>
            </div>
            {" "}
            <a className="m-round kit-card__go" href="#visit" aria-label="Reserve sleeping kit">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
                <path d="M5 12h13M13 6l6 6-6 6" />
              </svg>
            </a>
          </li>
          <li id="kit-packs" className="kit-card m-surface" style={{ '--kit-kit-tents-rotate-from': "-2.5deg", '--kit-kit-tents-rotate-to': "2.5deg" } as CSSProperties}>
            <div className="kit-card__media">
              <img src="https://images.unsplash.com/photo-1606175063459-796dce40e3aa?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGhpa2VyJTIwcmlkZ2UlMjB3YWxraW5nJTIwbW91bnRhaW5zfGVufDF8MXx8fDE3OTE0NjI3MzR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=470&amp;q=60" alt="A walker carrying a large black and red backpack across green hills" width="1600" height="2400" loading="lazy" />
            </div>
            <div className="kit-card__body">
              <h3 className="kit-card__title m-text-4">Packs</h3>
              <p className="m-text-7">Day packs to 70-litre trekking packs, adjusted to your back before you leave the shop.</p>
              <p className="kit-card__price m-text-5">From £5 a night</p>
            </div>
            {" "}
            <a className="m-round kit-card__go" href="#visit" aria-label="Reserve a pack">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
                <path d="M5 12h13M13 6l6 6-6 6" />
              </svg>
            </a>
          </li>
          <li id="kit-cook" className="kit-card m-surface" style={{ '--kit-kit-tents-rotate-from': "2.5deg", '--kit-kit-tents-rotate-to': "-2.5deg" } as CSSProperties}>
            <div className="kit-card__media">
              <img src="https://images.unsplash.com/photo-1768146336038-637fac0ad6bf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Y2FtcGluZyUyMHN0b3ZlJTIwY29va2luZyUyMHBvdCUyMG91dGRvb3JzfGVufDF8MXx8fDE3OTE0NjI3ODN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=470&amp;q=60" alt="A small gas stove with a pan on a rock outdoors" width="1600" height="2200" loading="lazy" />
            </div>
            <div className="kit-card__body">
              <h3 className="kit-card__title m-text-4">Cook</h3>
              <p className="m-text-7">Gas stoves, pans, mugs and a full canister, packed together in one bag.</p>
              <p className="kit-card__price m-text-5">From £4 a night</p>
            </div>
            {" "}
            <a className="m-round kit-card__go" href="#visit" aria-label="Reserve a stove set">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
                <path d="M5 12h13M13 6l6 6-6 6" />
              </svg>
            </a>
          </li>
          <li id="kit-boots" className="kit-card m-surface" style={{ '--kit-kit-tents-rotate-from': "-2.5deg", '--kit-kit-tents-rotate-to': "2.5deg" } as CSSProperties}>
            <div className="kit-card__media">
              <img src="https://images.unsplash.com/photo-1722641277093-247f90661dec?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8aGlraW5nJTIwYm9vdHMlMjByb2NrcyUyMGNsb3NldXB8ZW58MXwxfHx8MTc5MTQ2Mjc4NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=470&amp;q=60" alt="A pair of worn hiking boots standing on grass below a mountain" width="1600" height="2400" loading="lazy" />
            </div>
            <div className="kit-card__body">
              <h3 className="kit-card__title m-text-4">Boots</h3>
              <p className="m-text-7">Leather and fabric boots in half sizes, already worn in and never straight out of the box.</p>
              <p className="kit-card__price m-text-5">From £8 a night</p>
            </div>
            {" "}
            <a className="m-round kit-card__go" href="#visit" aria-label="Reserve boots">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
                <path d="M5 12h13M13 6l6 6-6 6" />
              </svg>
            </a>
          </li>
          <li id="kit-shells" className="kit-card m-surface" style={{ '--kit-kit-tents-rotate-from': "2.5deg", '--kit-kit-tents-rotate-to': "-2.5deg" } as CSSProperties}>
            <div className="kit-card__media">
              <img src="https://images.unsplash.com/photo-1580118587866-c2f60069f0ac?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cmFpbiUyMGphY2tldCUyMGhpa2VyJTIwd2V0fGVufDF8MXx8fDE3OTE0NjI3ODZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=470&amp;q=60" alt="A walker in an orange waterproof jacket on a wet woodland path" width="1600" height="2400" loading="lazy" />
            </div>
            <div className="kit-card__body">
              <h3 className="kit-card__title m-text-4">Shells</h3>
              <p className="m-text-7">Waterproof jackets and trousers, washed and reproofed after every single hire.</p>
              <p className="kit-card__price m-text-5">From £7 a night</p>
            </div>
            {" "}
            <a className="m-round kit-card__go" href="#visit" aria-label="Reserve waterproofs">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
                <path d="M5 12h13M13 6l6 6-6 6" />
              </svg>
            </a>
          </li>
        </ol>
      </div>
    </section>
  );
}
