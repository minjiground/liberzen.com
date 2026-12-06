import { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const pad = (n) => String(n).padStart(2, '0');
const SWIPE_PX = 50;

// 클릭한 사진부터 그 해의 모든 사진을 넘겨보는 암전 모달
// images: [{ id, name, url, thumb, month }]
const ImageModal = ({ images, initialId, onClose }) => {
  const [index, setIndex] = useState(() =>
    Math.max(0, images.findIndex((img) => img.id === initialId))
  );
  // 마지막으로 원본이 다 로드되어 화면에 선명하게 보였던 사진
  const [shown, setShown] = useState(null);
  const stripRef = useRef(null);
  const swipeRef = useRef(null);
  const image = images[index];
  const isShown = shown?.id === image.id;

  const go = (step) => setIndex((i) => (i + step + images.length) % images.length);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') go(1);
      if (event.key === 'ArrowLeft') go(-1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onClose]);

  // 현재 사진 원본을 먼저 받은 뒤에 앞뒤 사진을 미리 로드 (대역폭 경쟁 방지)
  const preloadNeighbors = () => {
    [1, -1].forEach((step) => {
      const next = images[(index + step + images.length) % images.length];
      if (next) new Image().src = next.url;
    });
  };

  // 필름스트립에서 현재 사진을 가운데로
  useEffect(() => {
    stripRef.current
      ?.querySelector('.active')
      ?.scrollIntoView?.({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }, [index, images]);

  const onFullLoaded = () => {
    setShown((prev) => (prev?.id === image.id ? prev : image));
    preloadNeighbors();
  };
  // 캐시된 원본은 onLoad 전에 complete 상태일 수 있다
  const markIfCached = (img) => {
    if (img?.complete && img.naturalWidth) onFullLoaded();
  };

  const onPointerDown = (event) => {
    swipeRef.current = event.clientX;
  };
  const onPointerUp = (event) => {
    if (swipeRef.current === null) return;
    const dx = event.clientX - swipeRef.current;
    swipeRef.current = null;
    if (Math.abs(dx) > SWIPE_PX) go(dx < 0 ? 1 : -1);
  };

  return (
    <Backdrop onClick={onClose}>
      <div className="bar chrome" onClick={(event) => event.stopPropagation()}>
        <span className="count">
          {pad(index + 1)} / {pad(images.length)}
        </span>
        {image.month && (
          <span className="month">
            {pad(image.month)} <em>{MONTH_NAMES[image.month - 1]}</em>
          </span>
        )}
        <button type="button" onClick={onClose} className="close-btn" aria-label="닫기" autoFocus>
          Close
        </button>
      </div>

      <div
        className="stage"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className="nav prev chrome" onClick={() => go(-1)} aria-label="이전 사진">
          ←
        </button>
        <div className="box" role="dialog" aria-modal="true" aria-label={image.name}>
          {/* 원본이 준비될 때까지 아래층에 보여줄 이미지:
              넘길 때는 방금 보던 선명한 원본을 유지하고, 처음 열 때만 썸네일 사용 */}
          {!isShown && (
            <img
              className={shown ? 'placeholder' : 'placeholder first'}
              src={shown ? shown.url : image.thumb}
              alt=""
              aria-hidden="true"
              draggable={false}
            />
          )}
          <img
            key={image.id}
            ref={markIfCached}
            className={isShown ? 'modal-image loaded' : 'modal-image'}
            src={image.url}
            alt={image.name}
            draggable={false}
            onLoad={onFullLoaded}
          />
        </div>
        <button type="button" className="nav next chrome" onClick={() => go(1)} aria-label="다음 사진">
          →
        </button>
      </div>

      <div className="strip chrome" ref={stripRef} onClick={(event) => event.stopPropagation()}>
        {images.map((img, i) => (
          <button
            key={img.id}
            type="button"
            className={i === index ? 'active' : undefined}
            onClick={() => setIndex(i)}
            aria-label={`${i + 1}번째 사진 보기`}
            aria-current={i === index ? 'true' : undefined}
          >
            <img src={img.thumb} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </Backdrop>
  );
};

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 300;
  display: grid;
  grid-template-rows: auto 1fr auto;
  background: #070707;
  color: var(--white);
  /* 암전: 배경이 먼저 어두워지고 → 사진 → 버튼·정보 순서로 */
  animation: blackout 0.4s var(--ease) both;
  @keyframes blackout {
    from {
      background: rgba(7, 7, 7, 0);
    }
  }
  @keyframes spotlight {
    from {
      opacity: 0;
      transform: scale(0.98);
    }
  }
  @keyframes appear {
    from {
      opacity: 0;
    }
  }
  .chrome {
    animation: appear 0.4s var(--ease) 0.15s both;
  }

  .bar {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    padding: 1.5rem var(--gutter);
    font-size: 0.6875rem;
    letter-spacing: var(--tracking);
    text-transform: uppercase;
    color: rgba(255, 255, 255, 0.6);
  }
  .month {
    em {
      font-family: var(--font-serif);
      font-size: 1.125rem;
      letter-spacing: 0;
      text-transform: none;
      color: var(--white);
      margin-left: 0.5rem;
    }
  }
  .close-btn {
    justify-self: end;
    background: transparent;
    border: none;
    color: var(--white);
    cursor: pointer;
    font-size: 0.6875rem;
    font-weight: 400;
    letter-spacing: var(--tracking);
    text-transform: uppercase;
  }

  .stage {
    position: relative;
    min-height: 0;
    display: grid;
    grid-template-columns: auto 1fr auto;
    align-items: center;
    padding: 0 var(--gutter);
    touch-action: pan-y;
    user-select: none;
  }
  .box {
    height: 100%;
    min-height: 0;
    display: grid;
    place-items: center;
    /* 사진 뒤로 은은한 스포트라이트 */
    background: radial-gradient(ellipse at center, rgba(255, 255, 255, 0.07), transparent 65%);
  }
  .placeholder,
  .modal-image {
    grid-area: 1 / 1;
    width: auto;
    height: calc(100vh - 13rem);
    max-width: 100%;
    object-fit: contain;
  }
  .placeholder.first {
    animation: spotlight 0.4s var(--ease) both;
  }
  .modal-image {
    opacity: 0;
    transition: opacity 0.3s var(--ease);
    &.loaded {
      opacity: 1;
    }
  }
  .nav {
    width: 48px;
    height: 48px;
    background: transparent;
    border: 1px solid rgba(255, 255, 255, 0.25);
    color: var(--white);
    font-size: 1rem;
    cursor: pointer;
    transition: background 0.3s, color 0.3s;
    &:hover {
      background: var(--white);
      color: var(--ink);
    }
  }

  .strip {
    display: flex;
    gap: 6px;
    padding: 1.25rem var(--gutter) 1.5rem;
    overflow-x: auto;
    scrollbar-width: none;
    &::-webkit-scrollbar {
      display: none;
    }
    button {
      flex: 0 0 44px;
      height: 56px;
      padding: 0;
      border: none;
      background: #1a1a1a;
      opacity: 0.35;
      cursor: pointer;
      transition: opacity 0.3s;
      &:hover,
      &.active {
        opacity: 1;
      }
      &.active {
        outline: 1px solid var(--white);
        outline-offset: 2px;
      }
    }
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  @media (max-width: 575px) {
    .stage {
      grid-template-columns: 1fr;
    }
    .nav {
      display: none;
    }
    .bar {
      grid-template-columns: auto 1fr auto;
      gap: 1rem;
      .month {
        text-align: center;
      }
    }
  }
`;

export default ImageModal;
