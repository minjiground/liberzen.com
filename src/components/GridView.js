import React from 'react';
import styled from 'styled-components';
import {useGlobalContext} from '../context/AppContext';

const GridView = () => {
  const {clothes, openModal} = useGlobalContext();
  return (
    <Wrapper>
      {clothes &&
        clothes.map((item) => {
          const {id, img, month} = item;
          return (
            <section className="main-container" key={id}>
              <h5 className="month eyebrow">
                Month {String(month).padStart(2, '0')}
              </h5>
              <div className="images">
                {img &&
                  img.map((image, index) => {
                    const {id, name, url} = image;
                    return (
                      <button
                        type="button"
                        className="frame"
                        onClick={() => openModal(id, index, month)}
                        key={id}
                      >
                        <img src={url} alt={name} loading="lazy" />
                      </button>
                    );
                  })}
              </div>
            </section>
          );
        })}
    </Wrapper>
  );
};

const Wrapper = styled.section`
  .main-container {
    margin-bottom: clamp(3rem, 7vw, 5rem);
  }
  .month {
    margin-bottom: 1.25rem;
    padding-bottom: 0.75rem;
    border-bottom: 1px solid var(--line);
    font-family: var(--font-sans);
  }
  .images {
    display: grid;
    gap: 1.5rem;
  }
  .frame {
    display: block;
    padding: 0;
    border: none;
    cursor: zoom-in;
    background: var(--paper-deep);
  }
  img {
    width: 100%;
    height: auto;
  }

  @media (min-width: 768px) {
    .images {
      grid-template-columns: repeat(2, 1fr);
      gap: 2rem;
      align-items: start;
    }
  }
`;

export default GridView;
