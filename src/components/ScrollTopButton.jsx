import { useEffect, useState } from 'react';
import { HiArrowUp } from 'react-icons/hi';
import { useLocation } from 'react-router';
import styled from 'styled-components';

const SHOW_AFTER_PX = 250;

const ScrollTopButton = () => {
  const [visible, setVisible] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER_PX);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // 페이지(연도 포함)가 바뀌면 맨 위로
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Btn
      type="button"
      className={visible ? 'active' : undefined}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="맨 위로"
      tabIndex={visible ? 0 : -1}
    >
      <HiArrowUp />
    </Btn>
  );
};

const Btn = styled.button`
  position: fixed;
  bottom: 1.5rem;
  right: 1.5rem;
  z-index: 90;
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  background: var(--paper);
  color: var(--ink);
  border: 1px solid var(--line);
  font-size: 0.75rem;
  cursor: pointer;
  pointer-events: none;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.4s var(--ease), transform 0.4s var(--ease),
    background 0.3s, color 0.3s;
  &:hover {
    background: var(--ink);
    color: var(--paper);
  }
  &.active {
    opacity: 1;
    transform: none;
    pointer-events: auto;
  }
`;

export default ScrollTopButton;
