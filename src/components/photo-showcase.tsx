'use client';

import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import { useRef, useState } from 'react';
import styles from './photo-showcase.module.css';

const photos = [
  ['parkhill-dining', 'Dining room', 'Sunlit dining table beneath glass pendants beside an open staircase'],
  ['parkhill-lounge', 'Living room', 'Curved sofa and brown armchairs in the sitting area'],
  ['kitchen-island', 'Kitchen', 'Waterfall kitchen island beside the stairs'],
  ['parkhill-bedroom', 'Bedroom', 'Bedroom furnished in soft cream tones'],
  ['parkhill-bath', 'Primary bath', 'Freestanding tub beside a glass shower with veined tile'],
  ['parkhill-dusk', 'Pool at dusk', 'Warm window lights reflected in the backyard pool'],
  ['parkhill-twilight', 'Exterior at dusk', 'Gabled white home with illuminated front steps'],
  ['parkhill-foyer', 'Foyer', 'View past the foyer seating toward the dining area'],
  ['parkhill-stairs', 'Staircase', 'Open staircase between the living room and kitchen'],
  ['parkhill-kitchen', 'Kitchen', 'Kitchen framed by the open staircase'],
  ['parkhill-fireplace', 'Dining room', 'Dining table facing a marble fireplace'],
  ['parkhill-hall', 'Hallway', 'Pendant lights by the dark accent wall leading to the powder room'],
  ['parkhill-vanity', 'Powder room', 'Vessel sink and curved mirror beside a tall window'],
  ['parkhill-closet', 'Walk-in closet', 'Wood shelving lining the walkway to the bathroom'],
  ['parkhill-bar', 'Wet bar', 'Wet bar with floating shelves and two beverage coolers'],
  ['parkhill-deck', 'Deck', 'White outdoor sectional on the deck'],
  ['parkhill-pool', 'Backyard', 'Daytime view of the pool and rear of the house'],
];

const featuredCount = 6;

export default function PhotoShowcase() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);
  const [src, title, alt] = photos[active];
  const change = (step: number) =>
    setActive(previous => (previous + step + photos.length) % photos.length);

  function grid(start: number, end: number) {
    return (
      <div className={styles.grid}>
        {photos.slice(start, end).map(([file, , description], index) => (
          <button key={file} type="button" aria-haspopup="dialog" onClick={() => {
            setActive(start + index);
            dialog.current?.showModal();
          }}>
            <Image src={`/images/${file}.webp`} alt={description} fill
              sizes="(max-width: 700px) 46vw, 31vw" />
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className={styles.gallery}>
      {grid(0, featuredCount)}
      <details>
        <summary className="edge-button">
          <span>See more</span><span>See less</span>
          <ChevronDown size={16} aria-hidden="true" />
        </summary>
        {grid(featuredCount, photos.length)}
      </details>
      <dialog className="photo-lightbox" ref={dialog} aria-label="Recent projects"
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onKeyDown={event => {
          if (event.key === 'ArrowRight') change(1);
          if (event.key === 'ArrowLeft') change(-1);
        }}>
        <div className="lightbox-top">
          <p>{title}</p>
          <button type="button" aria-label="Close photo gallery" onClick={() => dialog.current?.close()}>Close ×</button>
        </div>
        <div className="lightbox-image">
          <Image key={src} src={`/images/${src}.webp`} alt={alt} fill sizes="94vw" />
        </div>
        <div className="lightbox-bottom">
          <button type="button" aria-label="Previous photo" onClick={() => change(-1)}>Previous</button>
          <p aria-live="polite">{active + 1} / {photos.length}</p>
          <button type="button" aria-label="Next photo" onClick={() => change(1)}>Next</button>
        </div>
      </dialog>
    </div>
  );
}
