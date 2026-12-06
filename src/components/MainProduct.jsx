import styled from 'styled-components';
import { FaSearch } from 'react-icons/fa';
import { Link } from 'react-router';

const MainProduct = ({ src, year }) => (
  <Wrapper>
    <Link to={`/shop/${year}`} className="container" aria-label={`${year} 컬렉션 보기`}>
      <img src={src} alt={`${year} 컬렉션 대표 이미지`} loading="lazy" decoding="async" />
      <span className="link">
        <FaSearch />
      </span>
    </Link>
    <footer>
      <h5>{year} collections</h5>
    </footer>
  </Wrapper>
);

const Wrapper = styled.article`
  .container {
    display: block;
    position: relative;
    background: var(--clr-black);
    border-radius: var(--radius);
    transition: all 300ms linear;
  }
  img {
    width: 100%;
    display: block;
    object-fit: cover;
    border-radius: var(--radius);
    transition: var(--transition);
  }
  .link {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: black;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 50%;
    transition: var(--transition);
    opacity: 0;
    svg {
      font-size: 1.25rem;
      color: var(--clr-white);
    }
  }
  .container:hover img,
  .container:focus-visible img {
    opacity: 0.5;
  }
  .container:hover .link,
  .container:focus-visible .link {
    opacity: 1;
  }
  footer {
    margin-top: 1rem;
  }
  footer h5 {
    margin-bottom: 0;
    font-weight: 400;
  }
`;

export default MainProduct;
