import React, {useState} from 'react';
import {useEffect} from 'react';
import {HiArrowUp} from 'react-icons/hi';
import {useLocation} from 'react-router';
import styled from 'styled-components';
import {useGlobalContext} from '../context/AppContext';

const SideBtn = () => {
  const {handleScrollTop} = useGlobalContext();
  const [active, setActive] = useState(0);
  const location = useLocation();

  const onScroll = () => {
    const height = window.scrollY;
    if (height > 250) {
      setActive(height);
    } else {
      setActive(0);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <Btn>
      <button
        aria-label="Back to top"
        onClick={handleScrollTop}
        className={active ? 'arrowup active' : 'arrowup'}
      >
        <HiArrowUp />
      </button>
    </Btn>
  );
};

const Btn = styled.div`
  .arrowup {
    position: fixed;
    bottom: 1.5rem;
    right: 1.5rem;
    width: 44px;
    height: 44px;
    display: grid;
    place-items: center;
    background: var(--paper);
    color: var(--ink);
    border: 1px solid var(--line);
    font-size: 0.75rem;
    cursor: pointer;
    z-index: 90;
    pointer-events: none;
    opacity: 0;
    transform: translateY(8px);
    transition: opacity 0.4s var(--ease), transform 0.4s var(--ease),
      background 0.3s, color 0.3s;
    &:hover {
      background: var(--ink);
      color: var(--paper);
    }
  }
  .arrowup.active {
    opacity: 1;
    transform: none;
    pointer-events: auto;
  }
`;

export default SideBtn;
