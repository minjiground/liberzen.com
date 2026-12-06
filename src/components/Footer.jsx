import styled from 'styled-components';
import { Link } from 'react-router';
import { CONTACT, NAV_LINKS, SOCIAL } from '../config/site';

const Footer = () => {
  return (
    <Wrapper>
      <div className="section-center">
        <div className="cols">
          <div className="col">
            <span className="eyebrow">Visit</span>
            <div className="items">
              <p className="kr">{CONTACT.address}</p>
              <p className="kr">{CONTACT.hours}</p>
            </div>
          </div>
          <div className="col">
            <span className="eyebrow">Contact</span>
            <div className="items">
              <a href={`mailto:${CONTACT.email}`} aria-label={`이메일 ${CONTACT.email}`}>
                {CONTACT.email}
              </a>
              <a href={`tel:${CONTACT.phone}`} aria-label={`전화 ${CONTACT.phone}`}>
                {CONTACT.phone}
              </a>
            </div>
          </div>
          <div className="col">
            <span className="eyebrow">Follow</span>
            <div className="items inline">
              <a target="_blank" rel="noopener noreferrer" href={SOCIAL.instagram}>
                Instagram
              </a>
              <a rel="noopener noreferrer" target="_blank" href={SOCIAL.facebook}>
                Facebook
              </a>
            </div>
          </div>
          <div className="col">
            <span className="eyebrow">Explore</span>
            <div className="items inline">
              {/* 대문자로 표기해 상단 내비게이션 링크와 구분 */}
              {NAV_LINKS.slice(1).map(({ text, url }) => (
                <Link key={url} to={url}>
                  {text.charAt(0).toUpperCase() + text.slice(1)}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="wordmark" aria-hidden="true">
          LIBERZEN
        </div>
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
  }
  .col {
    display: grid;
    grid-template-columns: 5.5rem 1fr;
    align-items: baseline;
    padding: 1.1rem 0;
    border-top: 1px solid rgba(255, 255, 255, 0.12);
    &:last-child {
      border-bottom: 1px solid rgba(255, 255, 255, 0.12);
    }
  }
  .items {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    min-width: 0;
    overflow-wrap: anywhere;
    &.inline {
      flex-direction: row;
      flex-wrap: wrap;
      column-gap: 1.25rem;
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
  @media (min-width: 768px) {
    .cols {
      grid-template-columns: repeat(4, 1fr);
      gap: 1.5rem;
    }
    .col,
    .col:last-child {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
      padding: 0;
      border: none;
    }
    .items.inline {
      flex-direction: column;
    }
  }
`;

export default Footer;
