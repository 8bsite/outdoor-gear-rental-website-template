/** trips: a 3 by 3 grid of six customer photos and three quotes that zooms out from the centre photo (animation: scene:trips-zoom) */
export default function Trips() {
  return (
    <section id="trips" className="trips" data-8b-section="trips" aria-labelledby="trips-title">
      <div className="trips-head">
        <h2 id="trips-title" className="m-text-2" data-8b-motion="rise" data-8b-split="lines" data-8b-enter="96%">Where the kit went last month.</h2>
        <p className="trips-intro m-text-7">Photos and notes our customers sent back with the kit, muddy boots and all.</p>
      </div>
      <div className="trips-stage">
        <ul className="trips-grid" data-8b-items=":scope > li" data-8b-fixed="9">
          <li className="trips-cell">
            <img src="https://images.unsplash.com/photo-1697202120309-5b456026781a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8c2xlZXBpbmclMjBiYWclMjBpbnNpZGUlMjB0ZW50JTIwbW9ybmluZ3xlbnwxfDF8fHwxNzkxNDYyNzgwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1000&amp;q=60" alt="The view from inside a tent door across a range of mountains" width="1600" height="2133" loading="lazy" />
          </li>
          <li className="trips-cell trips-cell--quote m-surface">
            <blockquote>
              <p className="trips-quote m-text-4">“The tent had been pitched in their yard the day before. It didn’t leak once in two nights of Lakeland rain.”</p>
              <footer className="m-text-7">Hannah and Joe, wild camp for two</footer>
            </blockquote>
          </li>
          <li className="trips-cell">
            <img src="https://images.unsplash.com/photo-1609788063095-d71bf3c1f01f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8dHdvJTIwcGVvcGxlJTIwd2lsZCUyMGNhbXBpbmclMjB0ZW50fGVufDF8MHx8fDE3OTE0NjI4MDl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1000&amp;q=60" alt="Friends in camping chairs round a fire at night beside a lit tent" width="1600" height="1067" loading="lazy" />
          </li>
          <li className="trips-cell trips-cell--quote m-surface">
            <blockquote>
              <p className="trips-quote m-text-4">“Twenty minutes on my boots in the shop, and I came back off Fairfield without a single blister.”</p>
              <footer className="m-text-7">Priya, Fairfield Horseshoe</footer>
            </blockquote>
          </li>
          <li className="trips-cell trips-cell--centre">
            <img src="https://images.unsplash.com/photo-1671465184864-1fe3ea6c7734?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8dHdvJTIwcGVvcGxlJTIwd2lsZCUyMGNhbXBpbmclMjB0ZW50fGVufDF8MHx8fDE3OTE0NjI4MDl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A walker standing beside a small tent on a mountain top at dusk" width="1600" height="900" loading="lazy" />
          </li>
          <li className="trips-cell">
            <img src="https://images.unsplash.com/photo-1613560136056-80f1fa43686c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8cmFpbiUyMGphY2tldCUyMGhpa2VyJTIwd2V0fGVufDF8MXx8fDE3OTE0NjI3ODZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1000&amp;q=60" alt="Three walkers in waterproofs on a wet woodland track" width="1600" height="2000" loading="lazy" />
          </li>
          <li className="trips-cell">
            <img src="https://images.unsplash.com/photo-1758895342025-205eb6359eaa?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8aGlrZXJzJTIwb24lMjByaWRnZSUyMHBhdGh8ZW58MXwwfHx8MTc5MTQ2Mjg0Mnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1000&amp;q=60" alt="A walker on a rocky ridge disappearing into fog" width="1600" height="900" loading="lazy" />
          </li>
          <li className="trips-cell trips-cell--quote m-surface">
            <blockquote>
              <p className="trips-quote m-text-4">“We brought everything back soaked and nobody blinked. The family pack is booked again for August.”</p>
              <footer className="m-text-7">The Okafor family, family camp</footer>
            </blockquote>
          </li>
          <li className="trips-cell">
            <img src="https://images.unsplash.com/photo-1544143740-03aad32d5f7f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8dGVudCUyMGRyeWluZyUyMHN1bnxlbnwxfDB8fHwxNzkxNDYyODM5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1000&amp;q=60" alt="Looking out of a tent onto a sandy shore and the sea" width="1600" height="1067" loading="lazy" />
          </li>
        </ul>
      </div>
    </section>
  );
}
