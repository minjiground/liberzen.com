import { useEffect, useState } from 'react';
import { FaArrowUp } from 'react-icons/fa';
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
      <FaArrowUp />
    </Btn>
  );
};

const Btn = styled.button`
  position: fixed;
  bottom: 0;
  right: 0;
  z-index: 100;
  margin: 20px;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  border: transparent;
  background-color: black;
  color: white;
  font-size: 24px;
  cursor: pointer;
  transition: all 300ms linear;
  pointer-events: none;
  opacity: 0;
  &:hover {
    background-color: white;
    color: black;
  }
  &.active {
    opacity: 1;
    pointer-events: auto;
  }
`;

export default ScrollTopButton;
