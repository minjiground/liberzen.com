import styled from 'styled-components';
import { RiCloseFill } from 'react-icons/ri';
import NavList from './NavList';

const Sidebar = ({ isOpen, onClose }) => (
  <SidebarContainer>
    <aside className={isOpen ? 'sidebar show-sidebar' : 'sidebar'} aria-hidden={!isOpen}>
      <div className="sidebar-header">
        <span className="brand">liberzen</span>
        <button className="close-btn" type="button" onClick={onClose} aria-label="메뉴 닫기">
          <RiCloseFill />
        </button>
      </div>
      <ul className="links">
        <NavList onNavigate={onClose} />
      </ul>
    </aside>
  </SidebarContainer>
);

const SidebarContainer = styled.div`
  text-align: center;
  color: black;
  .brand {
    font-size: 2rem;
    font-weight: bold;
    letter-spacing: var(--spacing);
    text-transform: capitalize;
  }
  .sidebar-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 1.5rem;
  }
  .close-btn {
    font-size: 2rem;
    background: transparent;
    border-color: transparent;
    transition: var(--transition);
    cursor: pointer;
    margin-top: 0.2rem;
    color: black;
  }
  .close-btn:hover {
    transform: scale(1.14);
  }
  .links {
    margin-bottom: 2rem;
  }
  .links a {
    display: block;
    text-align: left;
    font-size: 1rem;
    text-transform: capitalize;
    padding: 1rem 1.5rem;
    color: black;
    transition: var(--transition);
    letter-spacing: var(--spacing);
  }
  .links a:hover {
    padding-left: 2rem;
    background: black;
    color: white;
    font-weight: bold;
  }
  .sidebar {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: var(--clr-white);
    transition: var(--transition);
    transform: translate(-100%);
    z-index: -1;
    visibility: hidden;
  }
  .show-sidebar {
    transform: translate(0);
    z-index: 999;
    visibility: visible;
  }
  @media screen and (min-width: 992px) {
    .sidebar {
      display: none;
    }
  }
`;

export default Sidebar;
