import React from 'react';
import {Link, withRouter} from 'react-router-dom';
import {links} from '../utils/constants';
import styled from 'styled-components';

const NavList = ({closeSidebar, location: {pathname}}) => {
  return (
    <>
      {links.map((item) => {
        const {id, text, url} = item;
        const current =
          url === '/' ? pathname === '/' : pathname.startsWith(url.slice(0, 5));
        return (
          <Li key={id} current={current}>
            <Link onClick={closeSidebar} to={url}>
              {text}
            </Link>
          </Li>
        );
      })}
    </>
  );
};

const Li = styled.li`
  a {
    position: relative;
    display: inline-block;
    padding-bottom: 0.25rem;
    &::after {
      content: '';
      position: absolute;
      left: 0;
      bottom: 0;
      width: 100%;
      height: 1px;
      background: currentColor;
      transform: scaleX(${(props) => (props.current ? 1 : 0)});
      transform-origin: left;
      transition: transform 0.5s var(--ease);
    }
    &:hover::after {
      transform: scaleX(1);
    }
  }
`;

export default withRouter(NavList);
