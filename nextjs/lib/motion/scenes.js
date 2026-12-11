// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:kit-index
  motionKit.scene("kit-index", () => {
    const section = document.getElementById('kit');
    const list = section.querySelector('.kit-cards');
    const cards = [...list.querySelectorAll(':scope > li')];
    const nav = document.createElement('nav');
    nav.className = 'kit-index';
    nav.setAttribute('aria-label', section.dataset.indexLabel || '');
    const index = document.createElement('ol');
    index.className = 'kit-index__list';
    const marker = document.createElement('span');
    marker.className = 'kit-index__marker';
    marker.setAttribute('aria-hidden', 'true');
    index.append(marker);
    const links = cards.map(card => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.className = 'kit-index__link';
      link.href = `#${card.id}`;
      link.textContent = card.querySelector('.kit-card__title').textContent;
      item.append(link);
      index.append(item);
      return link;
    });
    nav.append(index);
    section.querySelector('.kit-grid').append(nav);
    let wide = true, stops = [], first = 0, last = 0, active = -1;
    motionKit.measure(() => {
      wide = matchMedia('(min-width: 761px)').matches;
      stops = links.map(link => wide ? link.parentElement.offsetTop : link.parentElement.offsetLeft);
      motionKit.set(marker, { width: wide ? '' : `${links[0].parentElement.offsetWidth}px` });
      const top = motionKit.box(list).y, centre = card => { const box = motionKit.box(card); return box.y + box.h / 2 - top; };
      first = centre(cards[0]);
      last = centre(cards[cards.length - 1]);
    });
    motionKit.track(list, 'top 50%', 'bottom 50%', progress => {
      const middle = progress * list.offsetHeight;
      const at = Math.min(1, Math.max(0, last > first ? (middle - first) / (last - first) : 0)) * (stops.length - 1);
      const from = Math.max(0, Math.min(stops.length - 2, Math.floor(at)));
      const position = stops[from] + ((stops[from + 1] ?? stops[from]) - stops[from]) * (at - from);
      motionKit.set(marker, { translate: wide ? `0 ${position}px` : `${position}px 0` });
      const current = Math.round(at);
      if (current !== active) {
        links.forEach((link, i) => link.classList.toggle('is-active', i === current));
        active = current;
      }
    });
  });

  // scene-script:packs-deal
  motionKit.scene("packs-deal", () => {
    const grid = document.querySelector("#packs .packs-grid"), cards = [...grid.querySelectorAll(":scope > .pack")];
    motionKit.measure(() => cards.forEach(card => motionKit.set(card, {
      '--packs-li-pack-translate-from': `${grid.offsetWidth / 2 - (card.offsetLeft + card.offsetWidth / 2)}px`,
      '--packs-li-pack-translate-from-2': `${grid.offsetHeight / 2 - (card.offsetTop + card.offsetHeight / 2)}px`
    })));
  });

  // scene-script:care-track
  motionKit.scene("care-track", () => {
    const section = document.getElementById('care');
    const pin = section.querySelector('.care-pin');
    const track = section.querySelector('.care-track');
    const panels = [...track.querySelectorAll('.care-panel')];
    const ticks = panels.map(panel => panel.querySelector('.care-tick'));
    let distance = 0, run = 0, lefts = [];
    motionKit.measure(() => {
      const style = getComputedStyle(pin);
      distance = Math.max(0, track.scrollWidth - (pin.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)));
      run = distance * 1.1;
      motionKit.set(section, { '--care-distance': `${distance}px`, '--care-run': `${run}px` });
      lefts = panels.map(panel => motionKit.box(panel).x);
    });
    motionKit.track(section, 'top 100%', 'bottom 0%', () => {
      const travel = (run ? Math.min(1, Math.max(0, -section.getBoundingClientRect().top / run)) : 0) * distance;
      ticks.forEach((tick, i) => {
        const from = lefts[i] - innerWidth * 0.96, to = lefts[i] - innerWidth * 0.7;
        const at = Math.min(1, Math.max(0, (travel - from) / (to - from)));
        motionKit.set(tick, { '--care-tick': 1 - (1 - at) ** 3 });
      });
    });
  });

  // scene-script:trips-zoom
  motionKit.scene("trips-zoom", () => {
    { const stage = document.querySelector("#trips .trips-stage"), room = document.createElement('div'), space = document.createElement('div'); room.className = "trips-stage-room"; space.className = "trips-stage-room-space"; space.setAttribute('aria-hidden', 'true'); stage.before(room); room.append(stage, space); }
    const stage = document.querySelector("#trips .trips-stage"), grid = stage.querySelector(".trips-grid"), centre = grid.querySelector(".trips-cell--centre");
    motionKit.measure(() => motionKit.set(grid, {
      '--trips-zoom-origin': `${centre.offsetLeft + centre.offsetWidth / 2}px ${centre.offsetTop + centre.offsetHeight / 2}px`,
      '--trips-zoom-from': Math.max(stage.clientWidth / centre.offsetWidth, stage.clientHeight / centre.offsetHeight) * 1.04
    }));
  });
}
