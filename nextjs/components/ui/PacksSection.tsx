'use client';

import { Fragment, useState, type CSSProperties } from 'react';

type Nights = '2' | '3' | '7';

const NIGHTS: { value: Nights; label: string }[] = [
  { value: '2', label: '2 nights' },
  { value: '3', label: '3 nights' },
  { value: '7', label: 'A week' },
];

const PACKS = [
  {
    rotate: '-9deg',
    src: 'https://images.unsplash.com/photo-1770276346161-00bd394e92c1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHR3byUyMHBlb3BsZSUyMHdpbGQlMjBjYW1waW5nJTIwdGVudHxlbnwxfDB8fHwxNzkxNDYyODA5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=620&q=60',
    alt: 'Two people sitting by a red tent on a rocky coast at sunset',
    title: 'Wild camp for two',
    items: ['Two-person tent', 'Two three-season bags', 'Two inflatable mats', 'Stove, pan and gas', 'Two head torches'],
    prices: { '2': '64', '3': '82', '7': '140' },
    label: 'Reserve the wild camp pack',
  },
  {
    rotate: '6deg',
    src: 'https://images.unsplash.com/photo-1706893838731-3d2d3574cbeb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8bW91bnRhaW4lMjBodXQlMjBoaWtlcnN8ZW58MXwwfHx8MTc5MTQ2MjgxMHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=620&q=60',
    alt: 'A small mountain hut on a rocky slope with a glacier behind it',
    title: 'Hut to hut',
    items: ['38-litre pack', 'Sleeping-bag liner', 'Jacket and overtrousers', 'Walking poles', 'Map case and compass'],
    prices: { '2': '48', '3': '60', '7': '98' },
    label: 'Reserve the hut to hut pack',
  },
  {
    rotate: '-4deg',
    src: 'https://images.unsplash.com/photo-1708464683223-651106e0295e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8ZmFtaWx5JTIwY2FtcGluZyUyMHRlbnQlMjBjYXJ8ZW58MXwwfHx8MTc5MTQ2MjgxMXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=620&q=60',
    alt: 'A canvas bell tent pitched on grass next to a campfire',
    title: 'Family camp',
    items: ['Six-berth tunnel tent', 'Four sleeping bags', 'Four foam mats', 'Two-burner stove', 'Camp lantern'],
    prices: { '2': '96', '3': '124', '7': '210' },
    label: 'Reserve the family camp pack',
  },
  {
    rotate: '10deg',
    src: 'https://images.unsplash.com/photo-1698521688714-dc482eb1c769?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8d2ludGVyJTIwaGlraW5nJTIwc25vdyUyMHdhbGtlcnN8ZW58MXwwfHx8MTc5MTQ2MjgxM3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=620&q=60',
    alt: 'Two walkers with packs crossing deep snow between bare trees',
    title: 'Winter day',
    items: ['B2 winter boots', 'Crampons', 'Ice axe', 'Insulated jacket', 'Steel flask'],
    prices: { '2': '36', '3': '46', '7': '80' },
    label: 'Reserve the winter day pack',
  },
];

/** packs: ready packs with a nights switch: four cards with photo, five items, and a price that follows the choice of 2 nights, 3 nights or a week (animation: scene:packs-deal) */
export default function PacksSection() {
  const [nights, setNights] = useState<Nights>('2');
  return (
    <section id="packs" className="packs" data-8b-section="packs" aria-labelledby="packs-title">
      <div className="packs-head">
        <h2 id="packs-title" className="m-text-2" data-8b-motion="rise" data-8b-split="lines" data-8b-enter="96%">Ready packs, so you only choose the weekend.</h2>
        <p className="packs-intro m-text-8">Packed, checked and labelled on the shelf the night before you come. Swap anything in the shop when you collect.</p>
        <fieldset className="packs-nights">
          <legend className="m-text-5">Hire for</legend>
          {NIGHTS.map(option => (
            <Fragment key={option.value}>
              {" "}
              <label className="packs-nights__option">
                <input type="radio" name="pack-nights" value={option.value} checked={nights === option.value} onChange={() => setNights(option.value)} />
                <span>{option.label}</span>
              </label>
            </Fragment>
          ))}
        </fieldset>
      </div>
      <ul className="packs-grid" data-8b-items=":scope > li">
        {PACKS.map(pack => (
          <li key={pack.title} className="pack m-surface-2" style={{ '--packs-li-pack-rotate-from': pack.rotate } as CSSProperties}>
            <div className="pack__media">
              <img src={pack.src} alt={pack.alt} width="1600" height="1067" loading="lazy" />
            </div>
            <div className="pack__body">
              <h3 className="m-text-4">{pack.title}</h3>
              <ul className="pack__items" data-8b-items=":scope > li">
                {pack.items.map(item => <li key={item} className="m-badge-2">{item}</li>)}
              </ul>
              <div className="pack__foot">
                <p className="pack__price m-text-4">
                  <data value={pack.prices[nights]} data-price-2={pack.prices['2']} data-price-3={pack.prices['3']} data-price-7={pack.prices['7']}>{`£${pack.prices[nights]}`}</data>
                </p>
                {" "}
                <a className="m-round" href="#visit" aria-label={pack.label}>
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
                    <path d="M5 12h13M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
