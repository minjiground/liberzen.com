import { Fragment, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import styled from 'styled-components';
import { isValidYear } from '../config/collections';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const pad = (n) => String(n).padStart(2, '0');

// 1월~12월 룩을 패션쇼처럼 한 화면에 한 룩씩 보여주는 세로 런웨이
const RunwayShow = ({ months, year, onSelect }) => {
  const rootRef = useRef(null);
  const [current, setCurrent] = useState({ look: 1, month: months[0]?.month });
  const total = months.reduce((sum, m) => sum + m.images.length, 0);
  const prevYear = Number(year) - 1;

  useEffect(() => {
    const root = rootRef.current;
    const looks = root.querySelectorAll('.look, .chapter');
    const fulls = root.querySelectorAll('img.full');
    const loadFull = (img) => {
      if (!img.src) img.src = img.dataset.src;
    };
    if (!('IntersectionObserver' in window)) {
      looks.forEach((el) => el.classList.add('in'));
      fulls.forEach(loadFull);
      return undefined;
    }
    // 원본 이미지는 화면 1.5장 앞에서 미리 불러온다 (썸네일 → 원본 교체)
    const preload = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            loadFull(entry.target);
            preload.unobserve(entry.target);
          }
        }),
      { rootMargin: '150% 0px' }
    );
    fulls.forEach((img) => preload.observe(img));
    // 화면에 들어오면 등장 애니메이션
    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('in');
        }),
      { threshold: 0.2 }
    );
    // 화면 중앙을 지나는 룩을 현재 룩으로
    const track = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const { look, month } = entry.target.dataset;
          setCurrent((prev) => ({
            look: look ? Number(look) : prev.look,
            month: Number(month),
          }));
        }),
      { rootMargin: '-50% 0px -50% 0px' }
    );
    looks.forEach((el) => {
      reveal.observe(el);
      track.observe(el);
    });
    return () => {
      preload.disconnect();
      reveal.disconnect();
      track.disconnect();
    };
  }, [months]);

  const goToMonth = (month) => {
    rootRef.current
      .querySelector(`#show-month-${month}`)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // 썸네일 비율을 읽어 원본과 같은 비율의 프레임을 만든다
  const setRatio = (event) => {
    const { naturalWidth, naturalHeight } = event.currentTarget;
    if (naturalWidth && naturalHeight) {
      event.currentTarget.closest('.look').style.setProperty('--ar', naturalWidth / naturalHeight);
    }
  };

  let lookNo = 0;

  return (
    <Wrapper ref={rootRef}>
      {months.map(({ id, month, images }) => (
        <Fragment key={id}>
          <header className="chapter" id={`show-month-${month}`} data-month={month}>
            <span className="chapter-num" aria-hidden="true">{pad(month)}</span>
            <h2>{MONTH_NAMES[month - 1]}</h2>
            <span className="eyebrow">
              {year} — {images.length} {images.length > 1 ? 'Looks' : 'Look'}
            </span>
          </header>
          {images.map((image) => {
            lookNo += 1;
            return (
              <figure className="look" key={image.id} data-look={lookNo} data-month={month}>
                <button
                  type="button"
                  className="frame"
                  onClick={() => onSelect(image)}
                  aria-label={`${month}월 이미지 크게 보기`}
                >
                  <img className="thumb" src={image.thumb} alt="" aria-hidden="true" onLoad={setRatio} />
                  <img
                    className="full"
                    data-src={image.url}
                    alt={image.name}
                    decoding="async"
                    onLoad={(e) => e.currentTarget.classList.add('loaded')}
                  />
                </button>
                <figcaption>
                  <span>Look {pad(lookNo)}</span>
                  <span>{MONTH_NAMES[month - 1]}</span>
                </figcaption>
              </figure>
            );
          })}
        </Fragment>
      ))}

      <footer className="finale">
        <span className="eyebrow">{year} Collection</span>
        <h2>
          <em>Fin.</em>
        </h2>
        {isValidYear(prevYear) && (
          <Link to={`/shop/${prevYear}`} className="link-line">
            Next show — {prevYear}
          </Link>
        )}
      </footer>

      <div className="hud">
        <span className="hud-month">
          {pad(current.month)} <em>{MONTH_NAMES[current.month - 1]}</em>
        </span>
        <div className="progress" role="group" aria-label="월 이동">
          {months.map(({ id, month }) => (
            <button
              key={id}
              type="button"
              className={month <= current.month ? 'seg done' : 'seg'}
              onClick={() => goToMonth(month)}
              aria-label={`${month}월로 이동`}
            />
          ))}
        </div>
        <span className="hud-count">
          Look {pad(current.look)} / {pad(total)}
        </span>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  position: relative;

  /* 월 막 */
  .chapter {
    min-height: 80vh;
    min-height: 80svh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 4rem var(--gutter);
    opacity: 0;
    transition: opacity 1.2s var(--ease);
    &.in {
      opacity: 1;
    }
  }
  .chapter-num {
    font-family: var(--font-sans);
    font-weight: 300;
    font-size: clamp(5rem, 18vw, 14rem);
    line-height: 1;
    color: transparent;
    -webkit-text-stroke: 1px var(--stone);
  }
  .chapter h2 {
    margin: -0.4em 0 1.5rem;
    font-size: clamp(2.5rem, 7vw, 5.5rem);
    font-style: italic;
  }

  /* 룩: 아래에서 작게 시작해 다가오듯 등장 */
  .look {
    --ar: 0.75;
    min-height: 100vh;
    min-height: 100svh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 3rem var(--gutter) 6rem;
    opacity: 0;
    transform: translateY(60px) scale(0.9);
    transition: opacity 1.4s var(--ease), transform 1.6s var(--ease);
    &.in {
      opacity: 1;
      transform: none;
    }
  }
  .frame {
    position: relative;
    display: block;
    width: min(88vw, 1100px, calc(78svh * var(--ar)));
    aspect-ratio: var(--ar);
    padding: 0;
    border: none;
    background: transparent;
    cursor: zoom-in;
    img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
    .thumb {
      filter: blur(6px);
    }
    .full {
      opacity: 0;
      transition: opacity 0.8s var(--ease);
      &.loaded {
        opacity: 1;
      }
    }
  }
  figcaption {
    display: flex;
    gap: 1.5rem;
    margin-top: 1.5rem;
    font-size: 0.6875rem;
    letter-spacing: var(--tracking);
    text-transform: uppercase;
    color: var(--stone);
    span:first-child {
      color: var(--ink);
    }
  }

  .finale {
    min-height: 70vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1.5rem;
    text-align: center;
    h2 {
      margin: 0;
      font-size: clamp(3rem, 9vw, 7rem);
    }
  }

  /* 하단 고정 진행 바 */
  .hud {
    position: sticky;
    bottom: 0;
    z-index: 40;
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 1.5rem;
    /* 오른쪽은 맨 위로 버튼(44px) 자리 */
    padding: 1rem calc(1.5rem + 44px + 1rem) 1rem var(--gutter);
    background: rgba(246, 244, 239, 0.9);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-top: 1px solid var(--line);
    font-size: 0.6875rem;
    letter-spacing: var(--tracking);
    text-transform: uppercase;
  }
  .hud-month em {
    font-family: var(--font-serif);
    font-size: 1rem;
    letter-spacing: 0;
    text-transform: none;
    margin-left: 0.5rem;
  }
  .progress {
    display: flex;
    gap: 4px;
  }
  .seg {
    width: clamp(10px, 3vw, 36px);
    height: 14px;
    padding: 0;
    border: none;
    background: linear-gradient(var(--line), var(--line)) center / 100% 2px no-repeat;
    cursor: pointer;
    transition: background 0.4s;
  }
  .seg.done {
    background: linear-gradient(var(--ink), var(--ink)) center / 100% 2px no-repeat;
  }
  .hud-count {
    justify-self: end;
  }
  @media (max-width: 575px) {
    .hud {
      grid-template-columns: 1fr auto;
      .progress {
        grid-column: 1 / -1;
        grid-row: 2;
        justify-content: space-between;
      }
    }
    .seg {
      flex: 1;
    }
  }
`;

export default RunwayShow;
