/** fitting: a held photo frame that swaps between three photos while three fitting stories scroll past (animation: scene:fitting-swap) */
export default function Fitting() {
  return (
    <section id="fitting" className="fitting" data-8b-section="fitting" aria-labelledby="fitting-title">
      <div className="fit-grid">
        <div className="fit-frame">
          <figure className="fit-photo">
            <img src="https://images.unsplash.com/photo-1730974657205-9ac80db8b284?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8bGFjaW5nJTIwaGlraW5nJTIwYm9vdHN8ZW58MXwxfHx8MTc5MTQ2MjgxNHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;q=60" alt="A walker tying a leather boot on a rock above a valley" width="1600" height="1943" loading="lazy" />
          </figure>
          <figure className="fit-photo">
            <img src="https://images.unsplash.com/photo-1622260614529-916d761f2391?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8YWRqdXN0aW5nJTIwYmFja3BhY2slMjBzdHJhcHN8ZW58MXwxfHx8MTc5MTQ2MjgxNXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=210&amp;q=60" alt="A man in a grey jumper checking a backpack among trees" width="1600" height="2400" loading="lazy" />
          </figure>
          <figure className="fit-photo">
            <img src="https://images.unsplash.com/photo-1567955465154-078c60ff5c9e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cmFpbiUyMGphY2tldCUyMGhpa2VyJTIwd2V0fGVufDF8MXx8fDE3OTE0NjI3ODZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=210&amp;q=60" alt="A walker in a blue and orange hooded waterproof, seen from behind" width="1600" height="2589" loading="lazy" />
          </figure>
        </div>
        <div className="fit-copy">
          <div className="fit-head">
            <h2 id="fitting-title" className="m-text-2" data-8b-motion="rise" data-8b-split="lines" data-8b-enter="96%">Fitted, not handed over.</h2>
            <p className="fit-intro m-text-7">Kit that fits is kit you forget about on the hill. Every hire starts with twenty minutes in our fitting room, and it costs nothing.</p>
          </div>
          <ol className="fit-stories" data-8b-items=":scope > li" data-8b-fixed="3">
            <li className="fit-story">
              <h3 className="m-text-6">Boots on a slope</h3>
              <p className="m-text">We measure both feet, lace you in and walk you up and down our ramp until your heel stays put on the way down.</p>
            </li>
            <li className="fit-story">
              <h3 className="m-text-6">Packs loaded to weight</h3>
              <p className="m-text">Your torso length sets the back system. We load the pack to what you will carry and settle the hip belt on your hips, not your waist.</p>
            </li>
            <li className="fit-story">
              <h3 className="m-text-6">Shells over your layers</h3>
              <p className="m-text">Jackets are tried over the fleece you will wear, arms up, so the cuffs stay at your wrists and the hood turns with your head.</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
