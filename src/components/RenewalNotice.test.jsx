import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router';
import RenewalNotice from './RenewalNotice';
import { RENEWAL_NOTICE } from '../config/notice';
import { CURRENT_YEAR } from '../config/years';

const renderNotice = () =>
  render(
    <MemoryRouter initialEntries={['/']}>
      <Routes>
        <Route path="/" element={<RenewalNotice />} />
        <Route path="/shop/:year" element={<p>shop page</p>} />
      </Routes>
    </MemoryRouter>
  );

const dialog = () => screen.queryByRole('dialog', { name: /new liberzen/i });

describe('RenewalNotice', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date('2026-12-22T10:00:00'));
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('shows on first visit', () => {
    renderNotice();
    expect(dialog()).toBeInTheDocument();
  });

  it('main button goes to the current collection and closes the notice', async () => {
    const user = userEvent.setup();
    renderNotice();
    await user.click(screen.getByRole('link', { name: `${CURRENT_YEAR} 컬렉션 둘러보기` }));
    expect(screen.getByText('shop page')).toBeInTheDocument();
    expect(dialog()).not.toBeInTheDocument();
    expect(sessionStorage.getItem(`${RENEWAL_NOTICE.id}:closed`)).toBe('1');
  });

  it('closes and stays closed for the rest of the visit', async () => {
    const user = userEvent.setup();
    const { unmount } = renderNotice();
    await user.click(screen.getByRole('button', { name: '닫기' }));
    expect(dialog()).not.toBeInTheDocument();
    unmount();
    renderNotice();
    expect(dialog()).not.toBeInTheDocument();
  });

  it('closes with Escape', async () => {
    const user = userEvent.setup();
    renderNotice();
    await user.keyboard('{Escape}');
    expect(dialog()).not.toBeInTheDocument();
  });

  it('"오늘 하루 보지 않기" hides it until the next day', async () => {
    const user = userEvent.setup();
    const { unmount } = renderNotice();
    await user.click(screen.getByRole('button', { name: '오늘 하루 보지 않기' }));
    unmount();

    sessionStorage.clear(); // 같은 날 새 방문
    const second = renderNotice();
    expect(dialog()).not.toBeInTheDocument();
    second.unmount();

    sessionStorage.clear(); // 다음 날 방문
    vi.setSystemTime(new Date('2026-12-23T10:00:00'));
    renderNotice();
    expect(dialog()).toBeInTheDocument();
  });

  it('stops showing after the end date', () => {
    vi.setSystemTime(new Date(`${RENEWAL_NOTICE.until}T23:00:00`));
    const { unmount } = renderNotice();
    expect(dialog()).toBeInTheDocument();
    unmount();
    const next = new Date(`${RENEWAL_NOTICE.until}T23:00:00`);
    next.setDate(next.getDate() + 1);
    vi.setSystemTime(next);
    renderNotice();
    expect(dialog()).not.toBeInTheDocument();
  });
});
