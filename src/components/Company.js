import React from 'react';
import styled from 'styled-components';
import LookStack from './LookStack';

const facts = [
  {label: 'Founded', value: '2001.08'},
  {label: 'Atelier', value: 'Sindang-dong, Seoul'},
  {label: 'Philosophy', value: 'Liberal Citizen'},
];

const Company = () => {
  return (
    <Wrapper>
      <span className="watermark" aria-hidden="true">
        LIBERZEN
      </span>
      <div className="section-center grid">
        <div className="text">
          <span className="eyebrow rise d1">
            Liberal Citizen — Founded 2001.08
          </span>
          <h1 className="rise d2">
            Liberzen
            <br />
            <em>could change you.</em>
          </h1>
          <p className="values rise d3">
            Honestly <i>·</i> Freely <i>·</i> Truthfully
          </p>
        </div>
        <div className="portrait rise d2">
          <LookStack />
        </div>
        <dl className="facts rise d4">
          {facts.map(({label, value}) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  position: relative;
  overflow: hidden;
  background: var(--ink);
  color: var(--white);
  padding: calc(var(--nav-height) + clamp(3rem, 7vw, 6rem)) 0
    clamp(3rem, 6vw, 5rem);

  .watermark {
    position: absolute;
    left: 50%;
    bottom: -0.18em;
    transform: translateX(-50%);
    font-size: clamp(4rem, 16vw, 18rem);
    font-weight: 300;
    letter-spacing: 0.12em;
    line-height: 1;
    white-space: nowrap;
    color: rgba(255, 255, 255, 0.035);
    pointer-events: none;
    user-select: none;
  }

  .grid {
    position: relative;
    display: grid;
    gap: 3rem;
  }
  .eyebrow {
    color: var(--accent);
  }
  h1 {
    margin: 2rem 0;
    font-size: clamp(2.5rem, 11vw, 5.75rem);
    em {
      white-space: nowrap;
      font-style: italic;
      color: rgba(255, 255, 255, 0.75);
    }
  }
  .values {
    margin: 0;
    font-size: 0.75rem;
    letter-spacing: var(--tracking);
    text-transform: uppercase;
    color: rgba(255, 255, 255, 0.7);
    i {
      font-style: normal;
      margin: 0 0.6em;
      color: var(--accent);
    }
  }


  .facts {
    display: grid;
    border-top: 1px solid rgba(255, 255, 255, 0.15);
    div {
      padding: 1.25rem 0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.15);
    }
    dt {
      font-size: 0.625rem;
      letter-spacing: var(--tracking);
      text-transform: uppercase;
      color: var(--stone);
      margin-bottom: 0.4rem;
    }
    dd {
      font-family: var(--font-serif);
      font-size: 1.5rem;
    }
  }

  .rise {
    opacity: 0;
    animation: rise 1.4s var(--ease) forwards;
  }
  .d1 {
    animation-delay: 0.2s;
  }
  .d2 {
    animation-delay: 0.4s;
  }
  .d3 {
    animation-delay: 0.6s;
  }
  .d4 {
    animation-delay: 0.8s;
  }

  @media (min-width: 992px) {
    .grid {
      grid-template-columns: repeat(12, 1fr);
      row-gap: 5rem;
    }
    .text {
      grid-column: 1 / span 7;
      align-self: center;
    }
    .portrait {
      grid-column: 9 / span 4;
    }
    .facts {
      grid-column: 1 / -1;
      grid-template-columns: repeat(3, 1fr);
      div {
        border-bottom: none;
        padding: 1.5rem 0 0;
      }
      div + div {
        border-left: 1px solid rgba(255, 255, 255, 0.15);
        padding-left: 2rem;
      }
    }
  }
`;

export default Company;
