import { useRef, useState } from 'react';
import { Link } from 'react-router';
import styled from 'styled-components';
import { VscUnmute, VscMute } from 'react-icons/vsc';
import HeroVideo from '../assets/liberzen.mp4';
// public/에 두고 index.html에서 preload (LCP 개선)
const HeroPoster = '/hero-poster.jpg';

const Video = () => {
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(true);

  const toggleSound = () => {
    const video = videoRef.current;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  return (
    <Wrapper className="section-center">
      <article className="img-container">
        <video
          className="video-content"
          src={HeroVideo}
          poster={HeroPoster}
          playsInline
          muted
          autoPlay
          loop
          ref={videoRef}
        />
        <button type="button" onClick={toggleSound} className="sound" aria-label={muted ? '소리 켜기' : '소리 끄기'}>
          {muted ? (
            <VscMute className="mute-icon" />
          ) : (
            <VscUnmute className="mute-icon" />
          )}
        </button>
      </article>
      <article className="content">
        <div className="underline" />
        <p>
          Any Designs, <br />
          Any Patterns, <br />
          Any Fabrics, <br />
          이를<br /> 
          리버젠식으로 <br />
          자르고, 박고, 다듬어 <br />
          저마다의 다움으로.
        </p>
        <Link to="/contact" className="btn hero-btn">
          contact us
        </Link>
      </article>
    </Wrapper>
  );
};
const Wrapper = styled.section`
  margin-top: 3rem;
  min-height: 80vh;
  .video-content {
    max-width: 100%;
    max-height: 100%;
    box-shadow: -3px 7px 42px -1px rgba(0, 0, 0, 0.69);
    -webkit-box-shadow: -3px 7px 42px -1px rgba(0, 0, 0, 0.69);
    -moz-box-shadow: -3px 7px 42px -1px rgba(0, 0, 0, 0.69);
    border-radius: 10px;
    position: relative;
  }
  .sound {
    /* button은 인라인 요소라 block으로 지정해야 기존 div와 같은 위치에 놓임 */
    display: block;
    position: absolute;
    transform: translate(20%, -300%);
    padding: 10px;
    background: none;
    border: none;
    font-size: 1.4rem;
    color: white;
    cursor: pointer;
  }
  .mute-icon {
    transition: all 0.3s linear;
  }
  .sound:hover .mute-icon {
    color: black;
    transform: scale(1.1);
    cursor: pointer;
  }
  .main-img {
    width: 100%;
    height: 240px;
  }

  .accent-img {
    display: none;
  }
  .img-container {
    width: 100%;
    display: block;
    margin-bottom: 4rem;
  }
  .content {
    width: 100%;
    height: 50%;
    h1{
      margin:0;
      font-size:1rem;
    }
  }

  .underline {
    width: 8rem;
    height: 0.25rem;
    margin-bottom: 1.25rem;
    background: black;
  }

  p {
    line-height: 2;
    max-width: 45em;
    margin-bottom: 2rem;
    color: black;
    font-size: 1rem;
  }
  @media (min-width: 992px) {
    margin-top: 0rem;
    height: calc(100vh - 5rem);
    grid-template-columns: 2fr 1fr;
    gap: 8rem;
    display: grid;
    place-items: center;
    h1 {
      margin-bottom: 2rem;
    }
    p {
      font-size: 1.25rem;
    }
    .hero-btn {
      width: 70%;
      padding: 0.5rem 1.5rem;
      font-size: 1rem;
    }
    .content {
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    .img-container {
      width: 40vw;
      height: 80%;
      display: flex;
      align-items: center;
      position: relative;
    }
    .main-img {
      width: 100%;
      height: 550px;
      position: relative;
      border-radius: var(--radius);
      display: block;
      object-fit: cover;
    }
    .accent-img {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 250px;
      transform: translateX(-50%);
      border-radius: var(--radius);
    }
    .sound {
      transform: translate(20%, -180%);
      font-size: 2rem;
    }
  }
`;
export default Video;
