import { Link, useLocation } from 'react-router';
import { NAV_LINKS } from '../config/site';

const NavList = ({ onNavigate }) => {
  const { pathname } = useLocation();

  return NAV_LINKS.map(({ text, url, matchPrefix }) => {
    const isActive = matchPrefix ? pathname.startsWith(matchPrefix) : pathname === url;
    return (
      <li key={url} className={isActive ? 'nav-item active' : 'nav-item'}>
        <Link to={url} onClick={onNavigate} aria-current={isActive ? 'page' : undefined}>
          {text}
        </Link>
      </li>
    );
  });
};

export default NavList;
