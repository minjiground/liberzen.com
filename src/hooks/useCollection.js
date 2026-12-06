import { useEffect, useState } from 'react';
import { fetchCollection } from '../api/collection';

// status: 'loading' | 'success' | 'empty' | 'error'
export const useCollection = (year) => {
  const [state, setState] = useState({ status: 'loading', months: [] });

  useEffect(() => {
    if (!year) return undefined;
    // 연도를 빠르게 바꿔도 이전 요청 결과가 덮어쓰지 않도록 취소
    const controller = new AbortController();
    setState({ status: 'loading', months: [] });

    fetchCollection(year, controller.signal)
      .then((months) =>
        setState({ status: months.length ? 'success' : 'empty', months })
      )
      .catch((error) => {
        if (error.name !== 'AbortError') setState({ status: 'error', months: [] });
      });

    return () => controller.abort();
  }, [year]);

  return state;
};
