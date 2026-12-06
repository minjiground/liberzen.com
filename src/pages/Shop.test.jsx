import { describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import App from '../App';
import { CURRENT_YEAR } from '../config/collections';

const months = [
  {
    id: 'rec1',
    month: 1,
    images: [
      { id: 'img1', name: 'jan-1.jpg', url: 'https://full/jan-1', thumb: 'https://thumb/jan-1' },
      { id: 'img2', name: 'jan-2.jpg', url: 'https://full/jan-2', thumb: 'https://thumb/jan-2' },
    ],
  },
];

const mockApi = (status, body) => {
  const fetchMock = vi.fn().mockResolvedValue(
    new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })
  );
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
};

const renderAt = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );

describe('Shop page', () => {
  it('loads the year from the URL and opens the runway show by default', async () => {
    const fetchMock = mockApi(200, { months });
    renderAt('/shop/2024');

    expect(await screen.findByAltText('jan-1.jpg')).toHaveAttribute('src', 'https://full/jan-1');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('2024 Collections');
    expect(fetchMock).toHaveBeenCalledWith('/api/collection/2024', expect.anything());
  });

  it('shows the look counter and month navigation in the runway show', async () => {
    mockApi(200, { months });
    renderAt('/shop/2024');

    await screen.findByAltText('jan-1.jpg');
    expect(screen.getByText('Look 01 / 02')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '1월로 이동' })).toBeInTheDocument();
  });

  it('uses thumbnails in the index (grid) view', async () => {
    mockApi(200, { months });
    const user = userEvent.setup();
    renderAt('/shop/2024');
    await screen.findByAltText('jan-1.jpg');

    await user.click(screen.getByRole('button', { name: '그리드 보기' }));
    expect(screen.getByAltText('jan-1.jpg')).toHaveAttribute('src', 'https://thumb/jan-1');
  });

  it('opens the full image in a modal and closes it with Escape', async () => {
    mockApi(200, { months });
    const user = userEvent.setup();
    renderAt('/shop/2024');

    const [first] = await screen.findAllByRole('button', { name: '1월 이미지 크게 보기' });
    await user.click(first);
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByRole('img')).toHaveAttribute('src', 'https://full/jan-1');

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('closes the modal with the close button', async () => {
    mockApi(200, { months });
    const user = userEvent.setup();
    renderAt('/shop/2024');

    const [, second] = await screen.findAllByRole('button', { name: '1월 이미지 크게 보기' });
    await user.click(second);
    expect(within(screen.getByRole('dialog')).getByRole('img')).toHaveAttribute('src', 'https://full/jan-2');

    await user.click(screen.getByRole('button', { name: '닫기' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('browses every image of the year inside the modal', async () => {
    mockApi(200, { months });
    const user = userEvent.setup();
    renderAt('/shop/2024');

    const [first] = await screen.findAllByRole('button', { name: '1월 이미지 크게 보기' });
    await user.click(first);
    const dialogImage = () => within(screen.getByRole('dialog')).getByRole('img');
    expect(screen.getByText('01 / 02')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '다음 사진' }));
    expect(dialogImage()).toHaveAttribute('src', 'https://full/jan-2');

    await user.keyboard('{ArrowRight}');
    expect(dialogImage()).toHaveAttribute('src', 'https://full/jan-1');

    await user.click(screen.getByRole('button', { name: '2번째 사진 보기' }));
    expect(dialogImage()).toHaveAttribute('src', 'https://full/jan-2');
    expect(screen.getByText('02 / 02')).toBeInTheDocument();
  });

  it('switches between show, grid and list views', async () => {
    mockApi(200, { months });
    const user = userEvent.setup();
    renderAt('/shop/2024');
    await screen.findByAltText('jan-1.jpg');

    const show = screen.getByRole('button', { name: '쇼 보기' });
    const grid = screen.getByRole('button', { name: '그리드 보기' });
    const list = screen.getByRole('button', { name: '리스트 보기' });
    expect(show).toHaveAttribute('aria-pressed', 'true');
    await user.click(grid);
    expect(grid).toHaveAttribute('aria-pressed', 'true');
    expect(show).toHaveAttribute('aria-pressed', 'false');
    await user.click(list);
    expect(list).toHaveAttribute('aria-pressed', 'true');
    expect(grid).toHaveAttribute('aria-pressed', 'false');
  });

  it('shows a "coming soon" message when the year has no table', async () => {
    mockApi(404, { months: [] });
    renderAt('/shop/2024');
    expect(await screen.findByText('2024 컬렉션은 준비 중입니다.')).toBeInTheDocument();
  });

  it('shows an error message when the API fails', async () => {
    mockApi(500, { error: 'upstream error' });
    renderAt('/shop/2024');
    expect(await screen.findByText(/불러오지 못했습니다/)).toBeInTheDocument();
  });

  it.each(['abcd', '1999', String(CURRENT_YEAR + 1)])(
    'shows not-found for unsupported year %s without calling the API',
    (year) => {
      const fetchMock = mockApi(200, { months });
      renderAt(`/shop/${year}`);
      expect(screen.getByText(/cannot be found/)).toBeInTheDocument();
      expect(fetchMock).not.toHaveBeenCalled();
    }
  );

  it('accepts a trailing slash in the URL', async () => {
    mockApi(200, { months });
    renderAt('/shop/2024/');
    expect(await screen.findByAltText('jan-1.jpg')).toBeInTheDocument();
  });

  it('marks the current year in the year navigation', async () => {
    mockApi(200, { months });
    renderAt('/shop/2024');
    const nav = screen.getByRole('navigation', { name: '컬렉션 연도' });
    expect(within(nav).getByRole('link', { name: '2024' })).toHaveAttribute('aria-current', 'page');
    expect(within(nav).getByRole('link', { name: String(CURRENT_YEAR) })).toBeInTheDocument();
  });
});
