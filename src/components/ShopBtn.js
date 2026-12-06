import React from "react";
import { Link, withRouter } from "react-router-dom";
import styled from "styled-components";

const category = () => {
  let max = 2026;
  let min = 2013;
  let years = [];
  for (let i = max - 1; i >= min; i--) {
    const data = { id: i, name: i };
    years.push(data);
  }
  return years;
};

const ShopBtn = ({ location: { pathname } }) => {
  const year = pathname.substr(6);
  return (
    <Wrapper>
      <nav className="section-center content-btn-box" aria-label="Collection years">
        {category().map((item) => {
          const { name, id } = item;
          return (
            <Link
              key={id}
              to={`/shop/${id}`}
              className={`year-btn ${name === Number(year) ? "active" : ""}`}
            >
              {name}
            </Link>
          );
        })}
      </nav>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  position: sticky;
  top: var(--nav-height);
  z-index: 50;
  background: rgba(246, 244, 239, 0.92);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--line);

  .content-btn-box {
    display: flex;
    gap: 2rem;
    overflow-x: auto;
    scrollbar-width: none;
    &::-webkit-scrollbar {
      display: none;
    }
  }
  .year-btn {
    position: relative;
    flex-shrink: 0;
    padding: 1.1rem 0;
    font-size: 0.75rem;
    font-weight: 400;
    letter-spacing: 0.18em;
    color: var(--stone);
    transition: color 0.3s;
    &:hover {
      color: var(--ink);
    }
  }
  .active {
    color: var(--ink);
    &::after {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      bottom: -1px;
      height: 1px;
      background: var(--ink);
    }
  }
`;

export default withRouter(ShopBtn);
