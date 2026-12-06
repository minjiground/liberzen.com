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
    <main style={{ backgroundColor: 'white' }}>
      <title>{`${year} Collections | LIBERZEN`}</title>
      <ShopHero year={year} />
      <Wrapper className="page">
        <div className="section-center products">
          <YearNav currentYear={Number(year)} />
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
    display: grid;
    gap: 3rem 1.5rem;
    margin: 4rem auto;
  }
  .message {
    margin: 4rem 0;
    text-align: center;
  }
  @media (min-width: 768px) {
    .products {
      grid-template-columns: 200px 1fr;
    }
  }
`;

export default Shop;
