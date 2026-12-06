import styled from 'styled-components';
import { Link } from 'react-router';
import { CURRENT_YEAR, FEATURED_COLLECTIONS } from '../config/collections';
import MainProduct from './MainProduct';

const FeaturedCollections = () => (
  <Wrapper className="section">
    <div className="title">
      <h2>Collections</h2>
      <div className="underline"></div>
      <div className="section-center featured">
        {FEATURED_COLLECTIONS.map(({ year, cover }) => (
          <MainProduct key={year} year={year} src={cover} />
        ))}
      </div>
    </div>
    <Link to={`/shop/${CURRENT_YEAR}`} className="btn">
      All Collections
    </Link>
  </Wrapper>
);

const Wrapper = styled.section`
  background: #fafafa;
  color: black;
  .featured {
    margin: 4rem auto;
    display: grid;
    gap: 2.5rem;
    img {
      height: 225px;
    }
  }
  .btn {
    display: block;
    width: 180px;
    margin: 0 auto;
    text-align: center;
  }
  @media (min-width: 576px) {
    .featured {
      grid-template-columns: repeat(auto-fit, minmax(360px, 1fr));
    }
  }
`;

export default FeaturedCollections;
