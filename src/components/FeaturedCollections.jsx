import styled from 'styled-components';
import { Link } from 'react-router';
import { CURRENT_YEAR, FEATURED_COLLECTIONS } from '../config/collections';
import MainProduct from './MainProduct';

const FeaturedCollections = () => (
  <Wrapper className="section">
    <div className="section-center">
      <header className="head">
        <div>
          <span className="eyebrow">Collections</span>
          <h2>Seasons of Liberzen</h2>
        </div>
        <Link to={`/shop/${CURRENT_YEAR}`} className="link-line">
          All Collections
        </Link>
      </header>
      <div className="featured">
        {FEATURED_COLLECTIONS.map(({ year, cover }, index) => (
          <MainProduct key={year} year={year} src={cover} index={index} />
        ))}
      </div>
    </div>
  </Wrapper>
);

const Wrapper = styled.section`
  background: var(--white);
  .head {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 2rem;
    margin-bottom: clamp(2.5rem, 6vw, 5rem);
    h2 {
      margin: 1rem 0 0;
    }
  }
  .featured {
    display: grid;
    gap: 3rem 1.5rem;
  }
  @media (min-width: 768px) {
    .featured {
      grid-template-columns: repeat(12, 1fr);
      align-items: start;
      article:nth-child(1) {
        grid-column: 1 / span 6;
      }
      article:nth-child(2) {
        grid-column: 8 / span 5;
        margin-top: 8rem;
      }
      article:nth-child(3) {
        grid-column: 4 / span 5;
        margin-top: 4rem;
      }
    }
  }
`;

export default FeaturedCollections;
