import { Link } from 'react-router';
import styled from 'styled-components';
import { YEARS } from '../config/collections';

const YearNav = ({ currentYear }) => (
  <Wrapper aria-label="컬렉션 연도">
    <ul className="section-center year-list">
      {YEARS.map((year) => (
        <li key={year}>
          <Link
            to={`/shop/${year}`}
            className={year === currentYear ? 'year-btn active' : 'year-btn'}
            aria-current={year === currentYear ? 'page' : undefined}
          >
            {year}
          </Link>
        </li>
      ))}
    </ul>
  </Wrapper>
);

const Wrapper = styled.nav`
  position: sticky;
  top: var(--nav-height);
  z-index: 50;
  background: rgba(246, 244, 239, 0.92);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--line);

  .year-list {
    display: flex;
    gap: 2rem;
    overflow-x: auto;
    scrollbar-width: none;
    &::-webkit-scrollbar {
      display: none;
    }
  }
  li {
    flex-shrink: 0;
  }
  .year-btn {
    position: relative;
    display: block;
    padding: 1.1rem 0;
    font-size: 0.75rem;
    font-weight: 400;
    letter-spacing: 0.18em;
    color: var(--stone);
    transition: color 0.3s;
    &:hover {
      color: var(--ink);
    }
  }
  .active {
    color: var(--ink);
    &::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: -1px;
      height: 1px;
      background: var(--ink);
    }
  }
`;

export default YearNav;
