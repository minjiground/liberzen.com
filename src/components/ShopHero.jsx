import styled from 'styled-components';
import { COVERS } from '../config/collections';

// 컬렉션을 보기 전, 패션쇼 초대장 같은 오프닝 화면
const ShopHero = ({ year, months = [], onEnter }) => {
  const looks = months.reduce((sum, m) => sum + m.images.length, 0);
  const first = months[0];
  // 대표 이미지가 없는 해는 그 해 첫 룩 사진을 사용
  const cover = COVERS[Number(year)] ?? first?.images[0]?.url;

  return (
    <Wrapper>
      <div className="section-center grid">
        <div className="text">
          <span className="eyebrow rise d1">Liberzen — Seoul · The Show</span>
          <h1 className="rise d2">
            <span className="year">{year}</span> <em>Collections</em>
          </h1>
          <dl className="meta rise d3">
            <div>
              <dt>Looks</dt>
              <dd>{looks ? String(looks).padStart(2, '0') : '—'}</dd>
            </div>
          </dl>
          <button type="button" className="enter rise d4" onClick={onEnter}>
            Enter the Show <span aria-hidden="true">↓</span>
          </button>
        </div>
        <figure className="cover rise d2">
          {cover ? (
            <img src={cover} alt={`${year} 컬렉션 대표 이미지`} />
          ) : (
            <span className="cover-empty" aria-hidden="true">{year}</span>
          )}
        </figure>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  background: var(--paper);
  padding: calc(var(--nav-height) + clamp(2rem, 5vw, 4rem)) 0 clamp(2.5rem, 5vw, 4rem);
  overflow: hidden;

  .grid {
    display: grid;
    gap: 2.5rem;
  }
  h1 {
    margin: 1.5rem 0 2.5rem;
    line-height: 0.9;
  }
  .year {
    display: block;
    font-family: var(--font-serif);
    font-weight: 300;
    font-size: clamp(5.5rem, 17vw, 13rem);
    letter-spacing: -0.02em;
  }
  em {
    display: block;
    margin-top: 0.15em;
    font-style: italic;
    font-size: clamp(2rem, 4.5vw, 3.75rem);
    color: var(--ink-soft);
  }

  .meta {
    display: grid;
    justify-content: start;
    padding: 1.25rem 0;
    border-top: 1px solid var(--line);
    border-bottom: 1px solid var(--line);
    margin-bottom: 2.5rem;
    dt {
      font-size: 0.625rem;
      letter-spacing: var(--tracking);
      text-transform: uppercase;
      color: var(--stone);
      margin-bottom: 0.35rem;
    }
    dd {
      font-family: var(--font-serif);
      font-size: 1.5rem;
    }
  }

  .enter {
    display: inline-flex;
    align-items: center;
    gap: 1rem;
    padding: 1.1rem 2rem;
    background: var(--ink);
    color: var(--paper);
    border: 1px solid var(--ink);
    font-family: var(--font-sans);
    font-size: 0.75rem;
    font-weight: 400;
    letter-spacing: var(--tracking);
    text-transform: uppercase;
    cursor: pointer;
    transition: background 0.3s, color 0.3s;
    span {
      transition: transform 0.4s var(--ease);
    }
    &:hover {
      background: transparent;
      color: var(--ink);
      span {
        transform: translateY(4px);
      }
    }
  }

  .cover {
    position: relative;
    overflow: hidden;
    aspect-ratio: 4 / 5;
    max-height: 72vh;
    background: var(--paper-deep);
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      animation: kenburns 18s ease-out both;
    }
  }
  @keyframes kenburns {
    from {
      transform: scale(1.12);
    }
    to {
      transform: scale(1);
    }
  }
  .cover-empty {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    font-family: var(--font-serif);
    font-size: clamp(4rem, 12vw, 9rem);
    color: transparent;
    -webkit-text-stroke: 1px var(--stone);
  }

  .rise {
    opacity: 0;
    animation: rise 1.2s var(--ease) forwards;
  }
  .d1 { animation-delay: 0.1s; }
  .d2 { animation-delay: 0.25s; }
  .d3 { animation-delay: 0.4s; }
  .d4 { animation-delay: 0.55s; }

  @media (min-width: 992px) {
    .grid {
      grid-template-columns: repeat(12, 1fr);
      align-items: center;
      min-height: calc(100vh - var(--nav-height) - 8rem);
    }
    .text {
      grid-column: 1 / span 6;
    }
    .cover {
      grid-column: 8 / span 5;
      justify-self: end;
      width: 100%;
    }
  }
`;

export default ShopHero;
