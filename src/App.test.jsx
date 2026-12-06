import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import App from './App';
import { CURRENT_YEAR, FEATURED_COLLECTIONS } from './config/collections';

const renderAt = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );

describe('App routes', () => {
  it('home shows the latest 3 collections and links to the current year', () => {
    renderAt('/');
    expect(FEATURED_COLLECTIONS.map((c) => c.year)).toEqual([
      CURRENT_YEAR,
      CURRENT_YEAR - 1,
      CURRENT_YEAR - 2,
    ]);
    for (const { year } of FEATURED_COLLECTIONS) {
      expect(screen.getByRole('link', { name: `${year} 컬렉션 보기` })).toHaveAttribute(
        'href',
        `/shop/${year}`
      );
    }
    expect(screen.getByRole('link', { name: /all collections/i })).toHaveAttribute(
      'href',
      `/shop/${CURRENT_YEAR}`
    );
  });

  it('toggles video sound with an accessible button', async () => {
    const user = userEvent.setup();
    renderAt('/');
    await user.click(screen.getByRole('button', { name: '소리 켜기' }));
    expect(screen.getByRole('button', { name: '소리 끄기' })).toBeInTheDocument();
  });

  it('renders about and contact pages', () => {
    renderAt('/about');
    expect(screen.getByText('Liberal Citizen')).toBeInTheDocument();
  });

  it('contact page has clickable email and phone links', () => {
    renderAt('/contact');
    expect(screen.getByRole('link', { name: 'liberzen01@hotmail.com' })).toHaveAttribute(
      'href',
      'mailto:liberzen01@hotmail.com'
    );
    expect(screen.getByRole('link', { name: '02-2254-2362' })).toHaveAttribute(
      'href',
      'tel:02-2254-2362'
    );
  });

  it('marks "collections" active on any shop page', () => {
    renderAt('/shop/2019');
    // 데스크톱 네비 + 모바일 사이드바 (둘 다 CSS상 숨겨질 수 있음)
    const links = screen.getAllByText('collections', { selector: 'a' });
    expect(links).toHaveLength(2);
    for (const link of links) expect(link).toHaveAttribute('aria-current', 'page');
    for (const link of screen.getAllByText('home', { selector: 'a' })) {
      expect(link).not.toHaveAttribute('aria-current');
    }
  });

  it('shows not-found for unknown routes', () => {
    renderAt('/nope');
    expect(screen.getByText(/cannot be found/)).toBeInTheDocument();
  });
});
