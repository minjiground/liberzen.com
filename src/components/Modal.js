import React, {useEffect} from 'react';
import styled from 'styled-components';
import {useGlobalContext} from '../context/AppContext';

const Modal = () => {
  const {isModalOpen, closeModal, monthData, showPhoto, handleClick} =
    useGlobalContext();
  const currentImage = monthData.find((item) => {
    return item.id === showPhoto.id;
  });

  useEffect(() => {
    if (!isModalOpen) return;
    const onKey = (e) => e.key === 'Escape' && closeModal();
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line
  }, [isModalOpen]);

  return (
    <Wrapper onClick={handleClick}>
      {monthData && (
        <div className={`modal ${isModalOpen ? 'openModal' : ''}`}>
          <button onClick={closeModal} className="close-btn" type="button">
            Close
          </button>
          <div className="box">
            {currentImage && (
              <img
                className="modal-image"
                src={currentImage.url}
                alt={currentImage.name}
              />
            )}
          </div>
        </div>
      )}
    </Wrapper>
  );
};
const Wrapper = styled.div`
  .modal {
    position: fixed;
    inset: 0;
    z-index: 300;
    display: grid;
    place-items: center;
    padding: 4.5rem var(--gutter) 2rem;
    background: rgba(246, 244, 239, 0.97);
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.5s var(--ease), visibility 0.5s var(--ease);
  }
  .openModal {
    opacity: 1;
    visibility: visible;
  }
  .box {
    height: 100%;
    display: grid;
    place-items: center;
  }
  .modal-image {
    max-width: 100%;
    max-height: calc(100vh - 7rem);
    object-fit: contain;
  }
  .close-btn {
    position: absolute;
    top: 1.75rem;
    right: var(--gutter);
    background: transparent;
    border: none;
    color: var(--ink);
    cursor: pointer;
    font-size: 0.6875rem;
    font-weight: 400;
    letter-spacing: var(--tracking);
    text-transform: uppercase;
  }
`;

export default Modal;
