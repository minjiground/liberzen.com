import styled from 'styled-components';
import { Link } from 'react-router';

const NotFound = () => (
  <Wrapper className="page-100">
    <title>페이지를 찾을 수 없습니다 | LIBERZEN</title>
    <section>
      <h3>Sorry, the page you tried cannot be found</h3>
      <Link to="/" className="btn">
        back home
      </Link>
    </section>
  </Wrapper>
);

const Wrapper = styled.main`
  background: #f4f3ee;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  h3 {
    text-transform: none;
    margin-bottom: 2rem;
  }
`;

export default NotFound;
