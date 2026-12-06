import React from "react";
import styled from "styled-components";
import contactImg from "../assets/2022.jpeg";

const details = [
  { label: "Email", value: "liberzen01@hotmail.com", href: "mailto:liberzen01@hotmail.com" },
  { label: "Phone", value: "02 2254 2362", href: "tel:02-2254-2362" },
  { label: "Atelier", value: "서울 신당동 승부빌딩", kr: true },
  { label: "Hours", value: "Mon — Fri, 11 AM — 5 PM" },
];

const Contact = () => {
  return (
    <Wrapper>
      <div className="section-center grid">
        <div className="text">
          <span className="eyebrow">Contact</span>
          <h1>
            Let's get <em>in touch.</em>
          </h1>
          <dl>
            {details.map(({ label, value, href, kr }) => (
              <div className="row" key={label}>
                <dt className="eyebrow">{label}</dt>
                <dd className={kr ? "kr" : ""}>
                  {href ? <a href={href}>{value}</a> : value}
                </dd>
              </div>
            ))}
          </dl>
          <div className="social">
            <a
              className="link-line"
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.instagram.com/liberzen/"
            >
              Instagram
            </a>
            <a
              className="link-line"
              rel="noopener noreferrer"
              target="_blank"
              href="https://www.facebook.com/Liberzen/"
            >
              Facebook
            </a>
          </div>
        </div>
        <figure className="image">
          <img src={contactImg} alt="Liberzen coat" />
        </figure>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.main`
  padding: calc(var(--nav-height) + clamp(3rem, 8vw, 6rem)) 0
    clamp(4rem, 10vw, 8rem);
  .grid {
    display: grid;
    gap: 4rem;
  }
  h1 {
    margin: 1.5rem 0 3rem;
    em {
      font-style: italic;
    }
  }
  dl {
    border-top: 1px solid var(--line);
    margin-bottom: 3rem;
  }
  .row {
    display: grid;
    grid-template-columns: 7rem 1fr;
    align-items: baseline;
    padding: 1.25rem 0;
    border-bottom: 1px solid var(--line);
  }
  dd {
    font-size: 1.0625rem;
    a {
      transition: opacity 0.3s;
      &:hover {
        opacity: 0.6;
      }
    }
  }
  .social {
    display: flex;
    gap: 2.5rem;
  }
  .image {
    aspect-ratio: 4 / 5;
    overflow: hidden;
    background: var(--paper-deep);
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }
  @media (min-width: 992px) {
    .grid {
      grid-template-columns: 1fr 1fr;
      gap: 8rem;
      align-items: center;
    }
  }
`;
export default Contact;
