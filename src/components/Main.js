import React from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";
import { clothes } from "../utils/constants";
import { MainProduct } from ".";

const FeaturedProducts = () => {
  return (
    <Wrapper className="section">
      <div className="section-center">
        <header className="head">
          <div>
            <span className="eyebrow">Collections</span>
            <h2>Seasons of Liberzen</h2>
          </div>
          <Link to="/shop/2025" className="link-line">
            All Collections
          </Link>
        </header>
        <div className="featured">
          {clothes
            .map((item, index) => {
              return <MainProduct key={item.id} index={index} {...item} />;
            })
            .slice(0, 3)}
        </div>
      </div>
    </Wrapper>
  );
};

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

export default FeaturedProducts;
