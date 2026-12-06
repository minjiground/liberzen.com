import styled from 'styled-components';
import { FaFacebookSquare, FaInstagram } from 'react-icons/fa';
import { SOCIAL } from '../config/site';

const Footer = () => {
  return (
    <Wrapper>
      <div>
        &copy; {new Date().getFullYear()}
        <span> LIBERZEN</span>
        <div className="social">
          <a rel="noopener noreferrer" target="_blank" href={SOCIAL.facebook} aria-label="리버젠 페이스북">
            <FaFacebookSquare className="navbar-info_icon facebook" />
          </a>
          <a target="_blank" rel="noopener noreferrer" href={SOCIAL.instagram} aria-label="리버젠 인스타그램">
            <FaInstagram className="navbar-info_icon insta" />
          </a>
        </div>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.footer`
  padding: 2rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: black;
  text-align: center;
  color: white;
  div {
    letter-spacing: 0.2rem;
  }
  span {
    color: #beb2a2;
    font-size: 1rem;
    font-weight: bold;
    letter-spacing: 0.3rem;
  }
  .social {
    margin: 1rem;
    font-size: 1rem;
  }
  a {
    margin: 5px;
    font-size: 1.5rem;
    color: white;
    &:hover .facebook,
    &:hover .insta {
      transform: scale(0.96);
      opacity: 0.7;
    }
  }

  @media (min-width: 776px) {
    flex-direction: row;
  }
`;

export default Footer;
