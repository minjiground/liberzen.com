import React from 'react';
import styled from 'styled-components';
import {Link} from 'react-router-dom';

const MainProduct = ({src, year, title, index}) => {
  return (
    <Wrapper>
      <Link to={`/shop/${year}`}>
        <div className="container">
          <img src={src} alt={`${year} collection ${title}`} loading="lazy" />
        </div>
        <footer>
          <span className="num">{String(index + 1).padStart(2, '0')}</span>
          <h5>{year} Collection</h5>
          <span className="view link-line">View</span>
        </footer>
      </Link>
    </Wrapper>
  );
};

const Wrapper = styled.article`
  .container {
    overflow: hidden;
    aspect-ratio: 4 / 5;
    background: var(--paper-deep);
  }
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 1.6s var(--ease);
  }
  a:hover img {
    transform: scale(1.04);
  }
  footer {
    margin-top: 1.25rem;
    display: grid;
    grid-template-columns: auto 1fr auto;
    align-items: baseline;
    gap: 1.25rem;
  }
  .num {
    font-size: 0.6875rem;
    letter-spacing: var(--tracking);
    color: var(--stone);
  }
  h5 {
    margin: 0;
    font-size: 1.5rem;
  }
  .view::after {
    transform: scaleX(0);
    transform-origin: left;
  }
  a:hover .view::after {
    transform: scaleX(1);
  }
`;
export default MainProduct;
