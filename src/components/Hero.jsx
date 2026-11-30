import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useCatalogue } from '../data/CatalogueContext.jsx';
import himalayanImage from '../images/slideshow/himalayan.jpeg';
import mandirImage from '../images/slideshow/mandir.jpeg';
import forestImage from '../images/slideshow/forest-t.jpeg';
import chandanImage from '../images/slideshow/precious-chandan.jpeg';
import tulsiImage from '../images/slideshow/tulsi.jpeg';
import champaImage from '../images/slideshow/green-champa.jpeg';
import tubeRoseImage from '../images/slideshow/tube-rose.jpeg';
import khasabImage from '../images/slideshow/khasab-oudh.jpeg';
import amberVanillaImage from '../images/slideshow/amber-vanilla.jpeg';
import subarnaImage from '../images/slideshow/subarna.jpeg';

const WHATSAPP = 'https://wa.me/917872308154';
const SLIDE_INTERVAL = 4200;

const SLIDES = [
  {
    src: himalayanImage,
    product: 'Himalayan',
    alt: 'Himalayan agarbatti fragrance bottle against snowy mountain artwork',
  },
  {
    src: mandirImage,
    product: 'Mandir',
    alt: 'Mandir agarbatti fragrance bottle with temple artwork',
  },
  {
    src: forestImage,
    product: 'Forest-T',
    alt: 'Forest-T jungle tulsi agarbatti fragrance bottle',
  },
  {
    src: chandanImage,
    product: 'Kesar Chandan',
    alt: 'Precious Chandan sandal fragrance bottle with sandalwood sticks',
  },
  {
    src: tulsiImage,
    product: 'Tulsi',
    alt: 'Tulsi holy basil blend agarbatti fragrance bottle',
  },
  {
    src: champaImage,
    product: 'Champa',
    alt: 'Green Champa agarbatti fragrance bottle with champa flowers',
  },
  {
    src: tubeRoseImage,
    product: 'Tube Rose',
    alt: 'Tube Rose agarbatti fragrance bottle surrounded by tuberoses',
  },
  {
    src: khasabImage,
    product: 'Khasab & Oudh',
    alt: 'Khasab & Oudh agarbatti fragrance bottle with oudh wood chips',
  },
  {
    src: amberVanillaImage,
    product: 'Amber Vanilla',
    alt: 'Amber Vanilla agarbatti fragrance bottle with vanilla pods',
  },
  {
    src: subarnaImage,
    product: 'Subarna',
    alt: 'Subarna rose and sandal agarbatti fragrance bottle with red roses',
  },
];

const TICKER_NAMES = [
  'Bela',
  'Champa',
  'Mogra',
  'Sandalwood',
  'Amber',
  'Kesar Chandan',
  'Lavender',
  'Black Rose',
  'Kasturi',
  'Tulsi Chandan',
  'Musk',
  'Oudh',
];

const Seal = () => (
  <svg className="stage__seal" viewBox="0 0 120 120" aria-hidden="true">
    <defs>
      <path
        id="sealCircle"
        d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0"
      />
    </defs>
    <circle cx="60" cy="60" r="58" fill="none" stroke="currentColor" strokeOpacity="0.4" />
    <circle cx="60" cy="60" r="31" fill="none" stroke="currentColor" strokeOpacity="0.3" />
    <text>
      <textPath href="#sealCircle">Handcrafted in East Medinipur · West Bengal ·</textPath>
    </text>
    <text className="seal-mono" x="60" y="68" textAnchor="middle">
      IF
    </text>
  </svg>
);

const Hero = () => {
  const { products } = useCatalogue();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const lowestPrice = products.reduce(
    (lowest, product) => Math.min(lowest, product.price),
    Infinity
  );

  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % SLIDES.length),
      SLIDE_INTERVAL
    );
    return () => window.clearInterval(timer);
  }, [paused]);

  const activeSlide = SLIDES[active];
  const featured = products.find((p) => p.name === activeSlide.product);

  return (
    <section className="hero" id="top">
      <div className="shell">
        <div className="hero__grid">
          <div className="hero__copy fade-in">
            <p className="eyebrow">Agarbatti fragrance manufacturer · East Medinipur</p>

            <h1 className="hero__title">
              The fragrance
              <br />
              behind <em>the incense.</em>
            </h1>

            <p className="hero__lede">
              Welcome to Ishika Fragrances
​At Ishika Fragrances, we believe that a great fragrance does more than scent a space—it creates an atmosphere, evokes emotion, and leaves a lasting impression. We are proud to be a trusted supplier of premium quality agarbatti fragrance oils, crafted to elevate your incense products and set your brand apart in the market.
            </p>

            <div className="hero__actions">
              <a href="#products" className="btn btn--solid">
                View price list
                <ArrowRight size={15} strokeWidth={2} />
              </a>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost"
              >
                <FaWhatsapp size={16} />
                WhatsApp us
              </a>
            </div>

            <ul className="hero__meta">
              <li>
                <strong>5</strong> fragrance families
              </li>
              <li>
                from{' '}
                <strong>
                  {Number.isFinite(lowestPrice)
                    ? `₹${lowestPrice.toLocaleString('en-IN')}`
                    : '—'}
                </strong>{' '}
                per kg
              </li>
            </ul>
          </div>

          <div className="hero__stage fade-in stagger-2">
            <div
              className="stage__arch"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocus={() => setPaused(true)}
              onBlur={() => setPaused(false)}
            >
              {SLIDES.map((slide, index) => (
                <img
                  key={slide.src}
                  className={`stage__photo${index === active ? ' is-active' : ''}`}
                  src={slide.src}
                  alt={slide.alt}
                  width="960"
                  height="1200"
                  loading={index === 0 ? 'eager' : 'lazy'}
                  aria-hidden={index !== active}
                />
              ))}

              <div className="stage__dots" role="group" aria-label="Featured fragrances">
                {SLIDES.map((slide, index) => (
                  <button
                    key={slide.src}
                    type="button"
                    className={`stage__dot${index === active ? ' is-active' : ''}`}
                    onClick={() => setActive(index)}
                    aria-label={`Show ${slide.product}`}
                    aria-pressed={index === active}
                  />
                ))}
              </div>
            </div>

            <Seal />

            <div className="stage__card">
              <p className="stage__card-kicker">From the catalogue</p>
              <p className="stage__card-name" aria-live="polite">
                {featured ? `No. ${featured.no} — ${featured.name}` : activeSlide.product}
              </p>
              {featured && (
                <p className="stage__card-price">
                  ₹{featured.price.toLocaleString('en-IN')}
                  <span>per kg</span>
                </p>
              )}
            </div>

            <span className="stage__vertical">Per-kg pricing, always in the open</span>
          </div>
        </div>
      </div>

      <div className="ticker" aria-hidden="true">
        <div className="ticker__track">
          {[...TICKER_NAMES, ...TICKER_NAMES].map((name, i) => (
            <span className="ticker__item" key={`${name}-${i}`}>
              {name}
              <span className="ticker__dot" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
