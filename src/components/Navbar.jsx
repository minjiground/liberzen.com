import styled from 'styled-components';
import { FaBars } from 'react-icons/fa';
import { Link } from 'react-router';
import NavList from './NavList';

const Navbar = ({ onOpenSidebar }) => (
  <NavContainer>
    <div className="nav-center">
      <div className="nav-header">
        <Link to="/">
          <span className="brand">LIBERZEN</span>
        </Link>
        <button type="button" className="nav-toggle" onClick={onOpenSidebar} aria-label="메뉴 열기">
          <FaBars />
        </button>
      </div>
      <ul className="nav-links">
        <NavList />
      </ul>
    </div>
  </NavContainer>
);

const NavContainer = styled.nav`
  height: 5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: black;

  .nav-center {
    width: 90vw;
    margin: 0 auto;
    max-width: var(--max-width);
  }
  .nav-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .brand {
    color: white;
    font-size: 1.5rem;
    font-weight: bold;
    letter-spacing: 0.4rem;
  }
  .nav-toggle {
    background: transparent;
    border: transparent;
    color: white;
    cursor: pointer;
    svg {
      font-size: 2rem;
    }
  }
  .nav-links {
    display: none;
  }
  @media (min-width: 800px) {
    .brand {
      font-size: 2rem;
    }
  }
  @media (min-width: 992px) {
    .nav-toggle {
      display: none;
    }
    .nav-center {
      display: grid;
      grid-template-columns: 1fr 1fr;
      align-items: center;
    }
    .nav-links {
      display: flex;
      justify-content: center;
      li {
        margin: 0 0.5rem;
        transition: all 300ms linear;
        &:hover {
          transform: scale(1.09);
        }
      }
      a {
        color: white;
        font-size: 1rem;
        text-transform: capitalize;
        letter-spacing: var(--spacing);
        padding: 0.5rem;
      }
      .active {
        border-bottom-color: white;
      }
    }
  }
`;

export default Navbar;
