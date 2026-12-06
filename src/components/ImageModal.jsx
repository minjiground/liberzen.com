import { useEffect } from 'react';
import styled from 'styled-components';
import { IoMdClose } from 'react-icons/io';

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
        <button type="button" onClick={onClose} className="close-btn" aria-label="닫기" autoFocus>
          <IoMdClose />
        </button>
      </div>
    </Backdrop>
  );
};

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 999;
  background-color: #000000ce;
  overflow-y: auto;
  .box {
    position: relative;
    margin: 8rem auto 2rem;
    max-width: 80vw;
  }
  .modal-image {
    width: 100%;
  }
  .close-btn {
    position: absolute;
    top: 0;
    right: 0;
    width: 2rem;
    height: 2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: white;
    border: none;
    border-radius: 4px;
    font-size: 2rem;
    color: black;
    cursor: pointer;
    transition: all 300ms linear;
    &:hover {
      color: white;
      background-color: black;
      transform: scale(1.04);
    }
  }
  @media (min-width: 776px) {
    .box {
      margin-top: 2rem;
      width: 55vw;
    }
  }
  @media (min-width: 1256px) {
    .box {
      margin-top: 1rem;
      width: 35vw;
    }
  }
`;

export default ImageModal;
