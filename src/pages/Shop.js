import React from 'react';
import {useLocation} from 'react-router';
import styled from 'styled-components';
import {ShopBtn, ShopHero, ShopList, ShopSort} from '../components';
import Modal from '../components/Modal';

const Shop = () => {
  const {pathname} = useLocation();
  const eachYear = pathname.substr(6, 11);
  return (
    <main style={{backgroundColor: 'var(--white)'}}>
      <Modal />
      <ShopHero />
      <ShopBtn />
      <Wrapper className="page">
        <div className="section-center products">
          <ShopSort />
          <ShopList eachYear={eachYear} />
        </div>
      </Wrapper>
    </main>
  );
};

const Wrapper = styled.div`
  .products {
    padding-top: 2.5rem;
    padding-bottom: clamp(4rem, 10vw, 8rem);
  }
`;
export default Shop;
