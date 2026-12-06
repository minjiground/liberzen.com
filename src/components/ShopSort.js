import React from 'react';
import styled from 'styled-components';
import {useGlobalContext} from '../context/AppContext';

const ShopSort = () => {
  const {loading, controlListView, controlGridView, grid_view} =
    useGlobalContext();

  return (
    <Wrapper>
      {!loading && (
        <div className="btn-container">
          <span className="eyebrow">View</span>
          <button
            onClick={controlGridView}
            type="button"
            className={`${grid_view ? 'active' : ''}`}
          >
            Grid
          </button>
          <button
            onClick={controlListView}
            className={`${!grid_view ? 'active' : ''}`}
            type="button"
          >
            Large
          </button>
        </div>
      )}
    </Wrapper>
  );
};

const Wrapper = styled.section`
  display: flex;
  justify-content: flex-end;
  margin-bottom: 2rem;
  min-height: 1.5rem;

  .btn-container {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    button {
      background: transparent;
      border: none;
      padding: 0 0 0.2rem;
      border-bottom: 1px solid transparent;
      font-size: 0.6875rem;
      font-weight: 400;
      letter-spacing: var(--tracking);
      text-transform: uppercase;
      color: var(--stone);
      cursor: pointer;
      transition: color 0.3s;
      &:hover {
        color: var(--ink);
      }
    }
    .active {
      color: var(--ink);
      border-bottom-color: var(--ink);
    }
  }
`;

export default ShopSort;
