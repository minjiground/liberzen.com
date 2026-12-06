import '@testing-library/jest-dom/vitest';
import { afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

// jsdom은 scrollTo를 구현하지 않음 (node 환경 테스트에서는 window가 없음)
if (typeof window !== 'undefined') window.scrollTo = () => {};
