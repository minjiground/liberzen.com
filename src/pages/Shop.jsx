import { useRef, useState } from 'react';
import { useParams } from 'react-router';
import styled from 'styled-components';
import { isValidYear } from '../config/collections';
import { useCollection } from '../hooks/useCollection';
import ShopHero from '../components/ShopHero';
import YearNav from '../components/YearNav';
import ViewToggle from '../components/ViewToggle';
import CollectionGallery from '../components/CollectionGallery';
import RunwayShow from '../components/RunwayShow';
import ImageModal from '../components/ImageModal';
import Loader from '../components/Loader';
import NotFound from './NotFound';

const Shop = () => {
  const { year } = useParams();
  const valid = isValidYear(year);
  const { status, months } = useCollection(valid ? year : null);
  const [view, setView] = useState('show');
  const [selectedImage, setSelectedImage] = useState(null);
  const startRef = useRef(null);

  if (!valid) return <NotFound />;

  // 모달 캐러셀용: 그 해의 모든 사진을 1월부터 순서대로
  const allImages = months.flatMap(({ month, images }) =>
    images.map((image) => ({ ...image, month }))
  );

  return (
    <main style={{ backgroundColor: 'var(--paper)' }}>
      <title>{`${year} Collections | LIBERZEN`}</title>
      <ShopHero
        year={year}
        months={months}
        onEnter={() => startRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
      />
      <YearNav currentYear={Number(year)} />
      <Wrapper className="page">
        <div className="section-center toolbar" ref={startRef}>
          <ViewToggle view={view} onChange={setView} />
        </div>
        {status === 'loading' && <Loader />}
        {status === 'error' && (
          <p className="message">컬렉션을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.</p>
        )}
        {status === 'empty' && (
          <p className="message">{year} 컬렉션은 준비 중입니다.</p>
        )}
        {status === 'success' && view === 'show' && (
          <RunwayShow months={months} year={year} onSelect={setSelectedImage} />
        )}
        {status === 'success' && view !== 'show' && (
          <div className="section-center products">
            <CollectionGallery
              months={months}
              variant={view}
              staggered={view === 'grid' && year === '2021'}
              onSelect={setSelectedImage}
            />
          </div>
        )}
      </Wrapper>
      {selectedImage && (
        <ImageModal
          images={allImages}
          initialId={selectedImage.id}
          onClose={() => setSelectedImage(null)}
        />
      )}
    </main>
  );
};

const Wrapper = styled.div`
  .toolbar {
    padding-top: 2rem;
    /* 상단 고정 메뉴 + 연도 메뉴 높이만큼 여유 */
    scroll-margin-top: calc(var(--nav-height) + 3.5rem);
  }
  .toolbar section {
    margin-bottom: 0;
  }
  .products {
    padding-top: 2rem;
    padding-bottom: clamp(4rem, 10vw, 8rem);
  }
  .message {
    margin: 4rem 0;
    text-align: center;
    color: var(--stone);
  }
`;

export default Shop;
