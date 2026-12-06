import { useEffect } from 'react';
import styled from 'styled-components';

const ImageModal = ({ image, onClose }) => {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <Backdrop onClick={onClose}>
      <div
        className="box"
        role="dialog"
        aria-modal="true"
        aria-label={image.name}
        onClick={(event) => event.stopPropagation()}
      >
        <img className="modal-image" src={image.url} alt={image.name} />
      </div>
      <button type="button" onClick={onClose} className="close-btn" aria-label="닫기" autoFocus>
        Close
      </button>
    </Backdrop>
  );
};

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 300;
  display: grid;
  place-items: center;
  padding: 4.5rem var(--gutter) 2rem;
  background: rgba(246, 244, 239, 0.97);
  animation: fade-in 0.5s var(--ease);
  @keyframes fade-in {
    from {
      opacity: 0;
    }
  }
  .box {
    max-width: 100%;
    max-height: 100%;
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

export default ImageModal;
