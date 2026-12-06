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
      </section>
    ))}
  </Wrapper>
);

const gridStyles = css`
  img {
    width: 90px;
    background-color: black;
    margin: 0.5rem;
  }
  @media (min-width: 768px) {
    img {
      width: 250px;
      margin: 1rem;
    }
  }
`;

const listStyles = css`
  img {
    width: 300px;
    margin: 0.7rem;
    object-fit: cover;
  }
  @media (min-width: 768px) {
    .month {
      text-align: left;
    }
    img {
      width: 200px;
      height: 250px;
    }
  }
`;

const Wrapper = styled.div`
  .month {
    border-bottom: 1px dotted black;
    padding: 1rem 0 2rem;
    text-align: center;
  }
  .staggered {
    &:nth-child(3n + 1) {
      text-align: left;
    }
    &:nth-child(3n + 2) {
      text-align: right;
    }
  }
  .thumb {
    padding: 0;
    border: none;
    background: none;
    cursor: pointer;
  }
  img {
    vertical-align: top;
    border-radius: 5px;
    box-shadow: 2px 4px 7px -2px rgba(66, 62, 62, 0.75);
    transition: transform 300ms linear;
    &:hover {
      transform: scale(0.95);
    }
  }
  ${({ $variant }) => ($variant === 'list' ? listStyles : gridStyles)}
`;

export default CollectionGallery;
