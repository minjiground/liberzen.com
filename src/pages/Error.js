import React from 'react';
import styled from 'styled-components';
import {Link} from 'react-router-dom';
const Error = () => {
  return (
    <Wrapper className="page-100">
      <section>
        <span className="eyebrow">404</span>
        <h3>The page you are looking for cannot be found.</h3>
        <Link to="/" className="btn">
          back home
        </Link>
      </section>
    </Wrapper>
  );
};

const Wrapper = styled.main`
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding-left: var(--gutter);
  padding-right: var(--gutter);
  h3 {
    margin: 1.5rem auto 2.5rem;
    max-width: 20ch;
  }
`;

export default Error;
