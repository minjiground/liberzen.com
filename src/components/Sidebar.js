import React from 'react';
import styled from 'styled-components';
import {useGlobalContext} from '../context/AppContext';
import NavList from './NavList';

const Sidebar = () => {
  const {isOpen, closeSidebar} = useGlobalContext();
  return (
    <SidebarContainer>
      <aside className={`${isOpen ? 'sidebar show-sidebar' : 'sidebar'}`}>
        <div className="sidebar-header">
          <span className="wordmark">LIBERZEN</span>
          <button className="close-btn" type="button" onClick={closeSidebar}>
            Close
          </button>
        </div>
        <ul className="links">
          <NavList closeSidebar={closeSidebar} />
        </ul>
        <div className="sidebar-footer">
          <p className="kr">저마다의 다움으로.</p>
          <a
            className="eyebrow"
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.instagram.com/liberzen/"
          >
            Instagram
          </a>
        </div>
      </aside>
    </SidebarContainer>
  );
};

const SidebarContainer = styled.div`
  .sidebar {
    position: fixed;
    inset: 0;
    z-index: 200;
    display: flex;
    flex-direction: column;
    padding: 0 var(--gutter) 2.5rem;
    background: var(--paper);
    color: var(--ink);
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.5s var(--ease), visibility 0.5s var(--ease);
  }
  .show-sidebar {
    opacity: 1;
    visibility: visible;
  }
  .sidebar-header {
    height: var(--nav-height);
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .wordmark {
    font-size: 1.125rem;
    font-weight: 400;
    letter-spacing: 0.55em;
  }
  .close-btn {
    background: transparent;
    border: none;
    color: inherit;
    cursor: pointer;
    font-size: 0.6875rem;
    font-weight: 400;
    letter-spacing: var(--tracking);
    text-transform: uppercase;
  }
  .links {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 1.25rem;
    li {
      opacity: 0;
      transform: translateY(16px);
      transition: opacity 0.6s var(--ease), transform 0.6s var(--ease);
    }
    a {
      font-family: var(--font-serif);
      font-size: 2.75rem;
      font-weight: 300;
      text-transform: capitalize;
      line-height: 1.1;
    }
  }
  .show-sidebar .links li {
    opacity: 1;
    transform: none;
    &:nth-child(2) {
      transition-delay: 0.06s;
    }
    &:nth-child(3) {
      transition-delay: 0.12s;
    }
    &:nth-child(4) {
      transition-delay: 0.18s;
    }
  }
  .sidebar-footer {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    border-top: 1px solid var(--line);
    padding-top: 1.5rem;
    p {
      margin: 0;
    }
  }
  @media screen and (min-width: 992px) {
    .sidebar {
      display: none;
    }
  }
`;
export default Sidebar;
