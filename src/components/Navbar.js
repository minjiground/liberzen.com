import React, {useEffect, useState} from 'react';
import styled from 'styled-components';
import {useGlobalContext} from '../context/AppContext';
import NavList from './NavList';
import {Link, useLocation} from 'react-router-dom';
import DropBanner from './DropBanner';

const Navbar = () => {
  const {openSidebar} = useGlobalContext();
  const {pathname} = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // 홈 히어로 영상 위에서는 투명, 그 외에는 아이보리 배경
  const overlay = pathname === '/' && !scrolled;

  return (
    <>
      <NavContainer className={overlay ? 'overlay' : 'solid'}>
        <div className="nav-center">
          <ul className="nav-links">
            <NavList />
          </ul>
          <Link to="/" className="wordmark" aria-label="LIBERZEN home">
            LIBERZEN
          </Link>
          <div className="nav-right">
            <a
              className="nav-social"
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.instagram.com/liberzen/"
            >
              Instagram
            </a>
            <button type="button" className="nav-toggle" onClick={openSidebar}>
              Menu
            </button>
          </div>
        </div>
      </NavContainer>
      <DropBanner />
    </>
  );
};

const NavContainer = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  height: var(--nav-height);
  display: flex;
  align-items: center;
  transition: background 0.5s var(--ease), color 0.5s var(--ease),
    border-color 0.5s var(--ease);
  border-bottom: 1px solid transparent;

  &.overlay {
    color: var(--white);
    background: linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0));
  }
  &.solid {
    color: var(--ink);
    background: rgba(246, 244, 239, 0.92);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-bottom-color: var(--line);
  }

  .nav-center {
    width: 100%;
    max-width: var(--max-width);
    margin: 0 auto;
    padding: 0 var(--gutter);
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
  }
  .wordmark {
    grid-column: 2;
    font-size: 1.125rem;
    font-weight: 400;
    letter-spacing: 0.55em;
    margin-right: -0.55em;
  }
  .nav-right {
    grid-column: 3;
    justify-self: end;
    display: flex;
    align-items: center;
    gap: 2rem;
  }
  .nav-social,
  .nav-toggle {
    font-size: 0.6875rem;
    font-weight: 400;
    letter-spacing: var(--tracking);
    text-transform: uppercase;
  }
  .nav-social {
    display: none;
  }
  .nav-toggle {
    background: transparent;
    border: none;
    color: inherit;
    cursor: pointer;
  }
  .nav-links {
    display: none;
  }
  @media (min-width: 992px) {
    .nav-toggle {
      display: none;
    }
    .nav-social {
      display: inline-block;
    }
    .nav-links {
      grid-column: 1;
      grid-row: 1;
      display: flex;
      gap: 2.25rem;
      li:first-child {
        display: none;
      }
      a {
        font-size: 0.6875rem;
        font-weight: 400;
        letter-spacing: var(--tracking);
        text-transform: uppercase;
      }
    }
  }
`;

export default Navbar;
