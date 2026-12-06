import styled from 'styled-components';
import logoWhite from '../assets/logo-white.png';
import logoBlack from '../assets/logo-black.png';
import logoBeige from '../assets/logo-beige.png';

// 원단 질감: 미세 노이즈 + 직조 결
const noise = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.35 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

const fabrics = {
  camelWool: `${noise},
    repeating-linear-gradient(45deg, rgba(0,0,0,0.09) 0 2px, transparent 2px 5px),
    repeating-linear-gradient(-45deg, rgba(255,255,255,0.05) 0 1px, transparent 1px 6px),
    #a8845e`,
  charcoalWool: `${noise},
    repeating-linear-gradient(45deg, rgba(255,255,255,0.05) 0 2px, transparent 2px 5px),
    repeating-linear-gradient(-45deg, rgba(0,0,0,0.25) 0 1px, transparent 1px 6px),
    #3a3937`,
  creamLinen: `${noise},
    repeating-linear-gradient(0deg, rgba(120,100,70,0.08) 0 1px, transparent 1px 3px, rgba(120,100,70,0.05) 3px 5px, transparent 5px 7px),
    repeating-linear-gradient(90deg, rgba(120,100,70,0.07) 0 1px, transparent 1px 4px, rgba(255,255,255,0.25) 4px 5px, transparent 5px 8px),
    #e6dece`,
};

const labels = [
  { name: 'Black', kr: '블랙', src: logoBlack, fabric: fabrics.camelWool, thread: 'rgba(255,255,255,0.75)', tilt: -2},
  { name: 'White', kr: '화이트', src: logoWhite, fabric: fabrics.charcoalWool, thread: 'rgba(60,60,60,0.7)', tilt: 1.5},
  { name: 'Beige', kr: '베이지', src: logoBeige, fabric: fabrics.creamLinen, thread: 'rgba(40,40,40,0.6)', tilt: -1},
];

// 핑킹가위로 자른 듯한 위·아래 지그재그 가장자리
const pinked = (() => {
  const teeth = 28;
  const depth = 1.4;
  const top = [];
  const bottom = [];
  for (let i = 0; i <= teeth * 2; i++) {
    const x = (i / (teeth * 2)) * 100;
    top.push(`${x}% ${i % 2 ? depth : 0}%`);
    bottom.push(`${100 - x}% ${i % 2 ? 100 - depth : 100}%`);
  }
  return `polygon(${[...top, ...bottom].join(',')})`;
})();

const tilt = (e) => {
  const card = e.currentTarget;
  const r = card.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  card.style.setProperty('--ry', `${x * 14}deg`);
  card.style.setProperty('--rx', `${-y * 14}deg`);
  card.style.setProperty('--lift', '1');
};
const reset = (e) => {
  const card = e.currentTarget;
  card.style.setProperty('--ry', '0deg');
  card.style.setProperty('--rx', '0deg');
  card.style.setProperty('--lift', '0');
};

const Label = () => {
  return (
    <Wrapper className="section">
      <div className="section-center">
        <div className="intro">
          <span className="eyebrow">The Label</span>
          <h3>Woven into every piece.</h3>
        </div>
        <div className="featured">
          {labels.map(({ name, kr, src, fabric, thread, tilt: angle }, i) => (
            <figure
              className="card"
              key={name}
              onMouseMove={tilt}
              onMouseLeave={reset}
            >
              <div className="swatch">
                <div className="shadow" />
                <div className="fabric" style={{background: fabric}} />
                <div
                  className="label"
                  style={{'--thread': thread, '--angle': `${angle}deg`}}
                >
                  <img src={src} alt={`리버젠 ${kr} 라벨`} loading="lazy" />
                </div>
              </div>
              <figcaption>
                <span className="num">0{i + 1}</span>
                <span className="eyebrow">{name} Label</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  background: var(--paper);
  .intro {
    text-align: center;
    margin-bottom: clamp(2.5rem, 6vw, 4.5rem);
    h3 {
      margin-top: 1rem;
      font-style: italic;
    }
  }
  .featured {
    display: grid;
    gap: 3rem 2rem;
  }

  .card {
    --rx: 0deg;
    --ry: 0deg;
    --lift: 0;
    perspective: 1000px;
  }
  .swatch {
    position: relative;
    aspect-ratio: 4 / 5;
    display: grid;
    place-items: center;
    transform-style: preserve-3d;
    transform: rotateX(var(--rx)) rotateY(var(--ry));
    transition: transform 0.6s var(--ease);
  }
  .fabric {
    position: absolute;
    inset: 0;
    clip-path: ${pinked};
  }
  .shadow {
    position: absolute;
    inset: 6% 4% 2%;
    background: rgba(0, 0, 0, 0.35);
    filter: blur(14px);
    transform: translate3d(0, 18px, -40px);
    opacity: calc(0.45 + var(--lift) * 0.3);
    transition: opacity 0.6s var(--ease);
  }

  .label {
    position: relative;
    width: 78%;
    transform: translateZ(calc(8px + var(--lift) * 36px))
      rotate(var(--angle));
    box-shadow: 0 calc(2px + var(--lift) * 14px) calc(4px + var(--lift) * 22px)
      rgba(0, 0, 0, calc(0.28 + var(--lift) * 0.12));
    transition: transform 0.6s var(--ease), box-shadow 0.6s var(--ease);
    img {
      width: 100%;
    }
    /* 직조 결 */
    &::before {
      content: '';
      position: absolute;
      inset: 0;
      background: repeating-linear-gradient(
          0deg,
          rgba(0, 0, 0, 0.12) 0 1px,
          transparent 1px 2px
        ),
        repeating-linear-gradient(
          90deg,
          rgba(255, 255, 255, 0.06) 0 1px,
          transparent 1px 3px
        );
      mix-blend-mode: multiply;
      pointer-events: none;
    }
    /* 양끝 박음질 */
    &::after {
      content: '';
      position: absolute;
      top: -6%;
      bottom: -6%;
      left: 2.5%;
      right: 2.5%;
      border-left: 2px dashed var(--thread);
      border-right: 2px dashed var(--thread);
      pointer-events: none;
    }
  }

  figcaption {
    display: flex;
    align-items: baseline;
    gap: 1rem;
    margin-top: 1.75rem;
    .num {
      font-family: var(--font-serif);
      font-size: 1.25rem;
    }
  }

  @media (min-width: 768px) {
    .featured {
      grid-template-columns: repeat(3, 1fr);
    }
    .card:nth-child(2) {
      margin-top: 4rem;
    }
  }
`;

export default Label;
