import styled, { css } from 'styled-components';

// variant 'grid': 작은 썸네일 여러 장 / 'list': 큰 이미지
// staggered: 2021 컬렉션 전용 지그재그 정렬
const CollectionGallery = ({ months, variant, staggered = false, onSelect }) => (
  <Wrapper $variant={variant}>
    {months.map(({ id, month, images }) => (
      <section
        key={id}
        className={staggered ? 'month staggered' : 'month'}
        aria-label={`${month}월`}
      >
        <h5 className="month-label eyebrow" aria-hidden="true">
          Month {String(month).padStart(2, '0')}
        </h5>
        <div className="images">
          {images.map((image) => (
            <button
              key={image.id}
              type="button"
              className="thumb"
              onClick={() => onSelect(image)}
              aria-label={`${month}월 이미지 크게 보기`}
            >
              <img src={image.thumb} alt={image.name} loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      </section>
    ))}
  </Wrapper>
);

const gridStyles = css`
  .images {
    grid-template-columns: repeat(2, 1fr);
    gap: 0.75rem;
  }
  .thumb {
    aspect-ratio: 3 / 4;
  }
  img {
    height: 100%;
    object-fit: cover;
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

const listStyles = css`
  .images {
    gap: 1.5rem;
  }
  img {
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

const Wrapper = styled.div`
  .month {
    margin-bottom: clamp(3rem, 7vw, 5rem);
  }
  .month-label {
    margin-bottom: 1.25rem;
    padding-bottom: 0.75rem;
    border-bottom: 1px solid var(--line);
    font-family: var(--font-sans);
  }
  .images {
    display: grid;
  }
  /* 2021: 달마다 이미지 흐름 방향을 바꿔 지그재그 */
  .staggered:nth-child(2n) .images {
    direction: rtl;
  }
  .thumb {
    display: block;
    padding: 0;
    border: none;
    overflow: hidden;
    background: var(--paper-deep);
    cursor: zoom-in;
  }
  img {
    width: 100%;
    transition: transform 1.2s var(--ease);
  }
  .thumb:hover img,
  .thumb:focus-visible img {
    transform: scale(1.04);
  }
  ${({ $variant }) => ($variant === 'list' ? listStyles : gridStyles)}
`;

export default CollectionGallery;
