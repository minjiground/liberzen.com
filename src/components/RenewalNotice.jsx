import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import styled from 'styled-components';
import { RENEWAL_NOTICE } from '../config/notice';
import { CURRENT_YEAR } from '../config/years';

const today = () => {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

// 저장소 접근이 막힌 환경(사파리 프라이빗 모드 등)에서도 팝업이 깨지지 않게
const storage = {
  get: (store, key) => {
    try {
      return window[store].getItem(key);
    } catch {
      return null;
    }
  },
  set: (store, key, value) => {
    try {
      window[store].setItem(key, value);
    } catch {
      /* 저장 못 해도 이번 화면에서는 닫힌다 */
    }
  },
};

const HIDE_TODAY_KEY = `${RENEWAL_NOTICE.id}:hide-until`;
const CLOSED_KEY = `${RENEWAL_NOTICE.id}:closed`;

const shouldShowNotice = () => {
  if (!RENEWAL_NOTICE.enabled) return false;
  if (today() > RENEWAL_NOTICE.until) return false;
  // 닫기: 이번 방문(탭) 동안 안 뜸 / 오늘 하루 보지 않기: 오늘 안 뜸
  if (storage.get('sessionStorage', CLOSED_KEY)) return false;
  if (storage.get('localStorage', HIDE_TODAY_KEY) === today()) return false;
  return true;
};

const RenewalNotice = () => {
  const [open, setOpen] = useState(shouldShowNotice);

  const close = () => {
    storage.set('sessionStorage', CLOSED_KEY, '1');
    setOpen(false);
  };
  const hideToday = () => {
    storage.set('localStorage', HIDE_TODAY_KEY, today());
    close();
  };

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') close();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  if (!open) return null;

  return (
    <Backdrop onClick={close}>
      <div
        className="card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="renewal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className="close" onClick={close} aria-label="닫기" autoFocus>
          Close
        </button>
        <p className="eyebrow">Notice</p>
        <h2 id="renewal-title">
          A New <em>Liberzen</em>
        </h2>
        <hr />
        <p className="body">
          리버젠 홈페이지가 새롭게 단장했습니다.
          <br />
          새로운 모습으로 리버젠의 컬렉션과 이야기를 만나보세요.
        </p>
        <Link to={`/shop/${CURRENT_YEAR}`} className="primary" onClick={close}>
          {CURRENT_YEAR} 컬렉션 둘러보기
        </Link>
        <button type="button" className="text" onClick={hideToday}>
          오늘 하루 보지 않기
        </button>
      </div>
    </Backdrop>
  );
};

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 400;
  display: grid;
  place-items: center;
  padding: var(--gutter);
  background: rgba(7, 7, 7, 0.55);
  animation: notice-dim 0.4s var(--ease) both;
  @keyframes notice-dim {
    from {
      background: rgba(7, 7, 7, 0);
    }
  }
  @keyframes notice-rise {
    from {
      opacity: 0;
      transform: translateY(12px);
    }
  }

  .card {
    position: relative;
    width: min(100%, 26rem);
    padding: 3rem 2.5rem 2rem;
    background: var(--paper);
    color: var(--ink);
    text-align: center;
    animation: notice-rise 0.6s var(--ease) 0.1s both;
  }
  .close {
    position: absolute;
    top: 1.25rem;
    right: 1.25rem;
    padding: 0.25rem;
    background: transparent;
    border: none;
    color: var(--stone);
    font-size: 0.625rem;
    letter-spacing: var(--tracking);
    text-transform: uppercase;
    cursor: pointer;
    &:hover {
      color: var(--ink);
    }
  }
  .eyebrow {
    font-size: 0.6875rem;
    letter-spacing: var(--tracking);
    text-transform: uppercase;
    color: var(--stone);
  }
  h2 {
    margin-top: 1rem;
    font-size: clamp(2rem, 6vw, 2.5rem);
    line-height: 1.1;
    em {
      font-style: italic;
    }
  }
  hr {
    width: 2.5rem;
    margin: 1.75rem auto;
    border-top-color: var(--ink);
  }
  .body {
    font-family: var(--font-kr);
    font-size: 0.875rem;
    line-height: 1.9;
    color: var(--ink-soft);
    word-break: keep-all;
  }
  .primary {
    display: block;
    width: 100%;
    margin-top: 2.25rem;
    padding: 1rem;
    background: var(--ink);
    border: 1px solid var(--ink);
    color: var(--white);
    font-size: 0.6875rem;
    letter-spacing: var(--tracking);
    text-align: center;
    cursor: pointer;
    transition: background 0.3s, color 0.3s;
    &:hover {
      background: transparent;
      color: var(--ink);
    }
  }
  .text {
    margin-top: 1rem;
    background: transparent;
    border: none;
    color: var(--stone);
    font-size: 0.75rem;
    text-decoration: underline;
    text-underline-offset: 3px;
    cursor: pointer;
    &:hover {
      color: var(--ink);
    }
  }

  @media (max-width: 575px) {
    .card {
      padding: 2.5rem 1.5rem 1.5rem;
    }
  }
`;

export default RenewalNotice;
