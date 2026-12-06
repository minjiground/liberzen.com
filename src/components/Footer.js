import React from 'react';
import styled from 'styled-components';
import {Link} from 'react-router-dom';
import {links} from '../utils/constants';

const Footer = () => {
  return (
    <Wrapper>
      <div className="section-center">
        <div className="cols">
          <div className="col">
            <span className="eyebrow">Visit</span>
            <p className="kr">서울 신당동 승부빌딩</p>
            <p>Mon — Fri, 11 AM — 5 PM</p>
          </div>
          <div className="col">
            <span className="eyebrow">Contact</span>
            <a href="mailto:liberzen01@hotmail.com">liberzen01@hotmail.com</a>
            <a href="tel:02-2254-2362">02 2254 2362</a>
          </div>
          <div className="col">
            <span className="eyebrow">Follow</span>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.instagram.com/liberzen/"
            >
              Instagram
            </a>
            <a
              rel="noopener noreferrer"
              target="_blank"
              href="https://www.facebook.com/Liberzen/"
            >
              Facebook
            </a>
          </div>
          <div className="col">
            <span className="eyebrow">Explore</span>
            {links.slice(1).map(({id, text, url}) => (
              <Link key={id} to={url} style={{textTransform: 'capitalize'}}>
                {text}
              </Link>
            ))}
          </div>
        </div>
        <div className="wordmark">LIBERZEN</div>
        <div className="legal">
          <span>&copy; {new Date().getFullYear()} LIBERZEN</span>
          <span>Liberal Citizen — Since 2001</span>
        </div>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.footer`
  background: var(--ink);
  color: rgba(255, 255, 255, 0.85);
  padding: clamp(4rem, 8vw, 6rem) 0 2rem;
  .cols {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 2.5rem 1.5rem;
  }
  .col {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    .eyebrow {
      margin-bottom: 0.75rem;
    }
    p {
      margin: 0;
    }
    a {
      width: fit-content;
      transition: opacity 0.3s;
      &:hover {
        opacity: 0.6;
      }
    }
  }
  .wordmark {
    margin: clamp(4rem, 9vw, 7rem) 0 2rem;
    font-size: clamp(2.5rem, 13vw, 12rem);
    font-weight: 300;
    letter-spacing: 0.3em;
    line-height: 1;
    color: var(--white);
    white-space: nowrap;
    overflow: hidden;
  }
  .legal {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 0.5rem;
    padding-top: 1.5rem;
    border-top: 1px solid rgba(255, 255, 255, 0.15);
    font-size: 0.6875rem;
    letter-spacing: var(--tracking);
    text-transform: uppercase;
    color: var(--stone);
  }
  @media (min-width: 992px) {
    .cols {
      grid-template-columns: repeat(4, 1fr);
    }
  }
`;

export default Footer;
