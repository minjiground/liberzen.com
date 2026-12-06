import React from 'react';
import styled from 'styled-components';
import fasion1 from '../assets/fashion1.jpg';
import fasion2 from '../assets/fashion2.jpg';

const Hero = () => {
  return (
    <Wrapper className="section">
      <div className="section-center grid">
        <header className="title-block">
          <span className="eyebrow">Our Story</span>
          <h2>
            <span>Cut, stitched and refined —</span>
            <span>
              <em>the Liberzen way.</em>
            </span>
          </h2>
        </header>
        <blockquote className="manifesto kr">
          <p className="lead">
            어떤 디자인, 어떤 패턴, 어떤 원단이든
            <br />
            리버젠식으로 <strong>자르고, 박고, 다듬습니다.</strong>
          </p>
          <p className="sub">
            유행을 좇기보다 오래 곁에 두고 입을 수 있는 옷,
            <br />
            입는 사람마다의 <strong>다움</strong>이 드러나는 옷을 만듭니다.
          </p>
          <cite className="eyebrow">— Liberzen</cite>
        </blockquote>
        <figure className="main-img">
          <img src={fasion1} alt="Liberzen look on a country road" />
        </figure>
        <figure className="accent-img">
          <img src={fasion2} alt="Liberzen coats in the city" />
        </figure>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  background: var(--paper);
  .grid {
    display: grid;
    gap: 3rem;
  }
  h2 {
    margin: 1.5rem 0 0;
    font-size: clamp(1.25rem, 7vw, 4rem);
    span {
      display: block;
      white-space: nowrap;
    }
    em {
      font-style: italic;
      color: var(--ink-soft);
    }
  }

  .manifesto {
    position: relative;
    margin: 0;
    padding-left: 1.75rem;
    border-left: 1px solid var(--accent);
    word-break: keep-all;
    strong {
      font-weight: 400;
      color: var(--ink);
      background: linear-gradient(
        transparent 62%,
        rgba(163, 137, 106, 0.28) 62%
      );
    }
    .lead {
      font-size: clamp(1.25rem, 2.1vw, 1.75rem);
      line-height: 1.75;
      color: var(--ink-soft);
      margin-bottom: 1.75rem;
    }
    .sub {
      font-size: clamp(0.95rem, 1.2vw, 1.0625rem);
      line-height: 2;
      color: var(--stone);
      margin-bottom: 2rem;
    }
    cite {
      font-style: normal;
      color: var(--accent);
    }
  }

  figure {
    overflow: hidden;
  }
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .main-img {
    aspect-ratio: 4 / 5;
  }
  .accent-img {
    aspect-ratio: 5 / 4;
  }
  @media (max-width: 575px) {
    .manifesto br {
      display: none;
    }
  }
  @media (min-width: 992px) {
    .grid {
      grid-template-columns: repeat(12, 1fr);
      align-items: start;
      row-gap: 4rem;
    }
    .title-block {
      grid-column: 1 / -1;
    }
    .manifesto {
      grid-column: 1 / span 6;
      grid-row: 2;
      align-self: center;
    }
    .main-img {
      grid-column: 8 / span 5;
      grid-row: 2 / span 2;
    }
    .accent-img {
      grid-column: 2 / span 4;
      grid-row: 3;
    }
  }
`;
export default Hero;
