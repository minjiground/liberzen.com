import styled from 'styled-components';

const ShopHero = ({ year }) => (
  <Wrapper>
    <div className="section-center">
      <span className="eyebrow">Collections</span>
      <h1>
        {year} <em>Collections</em>
      </h1>
    </div>
  </Wrapper>
);

const Wrapper = styled.section`
  background: var(--paper);
  padding: calc(var(--nav-height) + clamp(3rem, 7vw, 5rem)) 0
    clamp(2.5rem, 5vw, 4rem);
  h1 {
    margin: 1.25rem 0 0;
    em {
      font-style: italic;
    }
  }
`;

export default ShopHero;
