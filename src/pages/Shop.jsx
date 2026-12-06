import { useState } from 'react';
import { useParams } from 'react-router';
import styled from 'styled-components';
import { isValidYear } from '../config/collections';
import { useCollection } from '../hooks/useCollection';
import ShopHero from '../components/ShopHero';
import YearNav from '../components/YearNav';
import ViewToggle from '../components/ViewToggle';
import CollectionGallery from '../components/CollectionGallery';
import ImageModal from '../components/ImageModal';
import Loader from '../components/Loader';
import NotFound from './NotFound';

const Shop = () => {
  const { year } = useParams();
  const valid = isValidYear(year);
  const { status, months } = useCollection(valid ? year : null);
  const [view, setView] = useState('grid');
  const [selectedImage, setSelectedImage] = useState(null);

  if (!valid) return <NotFound />;

  return (
    <main style={{ backgroundColor: 'var(--white)' }}>
      <title>{`${year} Collections | LIBERZEN`}</title>
      <ShopHero year={year} />
      <YearNav currentYear={Number(year)} />
      <Wrapper className="page">
        <div className="section-center products">
          <div>
            <ViewToggle view={view} onChange={setView} />
            {status === 'loading' && <Loader />}
            {status === 'error' && (
              <p className="message">컬렉션을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.</p>
            )}
            {status === 'empty' && (
              <p className="message">{year} 컬렉션은 준비 중입니다.</p>
            )}
            {status === 'success' && (
              <CollectionGallery
                months={months}
                variant={view}
                staggered={view === 'grid' && year === '2021'}
                onSelect={setSelectedImage}
              />
            )}
          </div>
        </div>
      </Wrapper>
      {selectedImage && (
        <ImageModal image={selectedImage} onClose={() => setSelectedImage(null)} />
      )}
    </main>
  );
};

const Wrapper = styled.div`
  .products {
    padding-top: 2.5rem;
    padding-bottom: clamp(4rem, 10vw, 8rem);
  }
  .message {
    margin: 4rem 0;
    text-align: center;
    color: var(--stone);
  }
`;

export default Shop;
