import styled from 'styled-components';

const ShopHero = ({ year }) => (
  <Wrapper>
    <div className="section-center">
      <h1>{year} Collections</h1>
      <div className="underline" />
    </div>
  </Wrapper>
);

const Wrapper = styled.section`
  background: #f4f3ee;
  width: 100%;
  min-height: 15vh;
  display: flex;
  align-items: center;
  color: black;
  h1 {
    margin: 1.5rem 0;
    font-size: 1.5rem;
  }
  @media (min-width: 800px) {
    h1 {
      font-size: 2rem;
    }
  }
`;

export default ShopHero;
