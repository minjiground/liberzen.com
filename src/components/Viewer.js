import React from 'react';
import styled from 'styled-components';

const Viewer = ({clothes, openModal, name = ''}) => {
  return (
    <Wrapper>
      {clothes &&
        clothes.map((item) => {
          const {id, img, month} = item;
          return (
            <section key={id} className={`main-container ${name}`}>
              <h5 className="month eyebrow">
                Month {String(month).padStart(2, '0')}
              </h5>
              <div className="images">
                {img &&
                  img.map((image, index) => {
                    const {id, url, name} = image;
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
    grid-template-columns: repeat(2, 1fr);
    gap: 0.75rem;
  }
  .frame {
    display: block;
    padding: 0;
    border: none;
    cursor: zoom-in;
    overflow: hidden;
    aspect-ratio: 3 / 4;
    background: var(--paper-deep);
  }
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 1.2s var(--ease), opacity 0.4s;
  }
  .frame:hover img {
    transform: scale(1.04);
  }

  @media (min-width: 768px) {
    .images {
      grid-template-columns: repeat(3, 1fr);
      gap: 1rem;
    }
  }
  @media (min-width: 1170px) {
    .images {
      grid-template-columns: repeat(4, 1fr);
    }
  }
`;

export default Viewer;
