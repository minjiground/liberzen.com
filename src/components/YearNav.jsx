import { Link } from 'react-router';
import styled from 'styled-components';
import { YEARS } from '../config/collections';

const YearNav = ({ currentYear }) => (
  <Wrapper aria-label="컬렉션 연도">
    <div className="content">
      <h5>Collections</h5>
      <ul className="year-list">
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
    </div>
  </Wrapper>
);

const Wrapper = styled.nav`
  h5 {
    margin: 1rem 0;
  }
  .year-list {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    margin-bottom: 1.25rem;
  }
  .year-btn {
    display: inline-block;
    margin: 0.7em 0;
    padding: 5px;
    letter-spacing: var(--spacing);
    border-radius: 3px;
    color: black;
    transition: all 300ms linear;
    &:hover {
      transform: scale(1.09);
      font-weight: bold;
    }
  }
  .active {
    background-color: black;
    color: white;
    font-weight: bold;
  }
  @media (min-width: 768px) {
    .content {
      position: sticky;
      top: 1rem;
    }
    .year-list {
      display: block;
    }
  }
`;

export default YearNav;
