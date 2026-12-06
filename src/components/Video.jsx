import { useRef, useState } from 'react';
import { Link } from 'react-router';
import styled from 'styled-components';
import HeroVideo from '../assets/hero.mp4';
import { CURRENT_YEAR } from '../config/collections';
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
    <Wrapper>
      <video
        className="video-content"
        src={HeroVideo}
        poster={HeroPoster}
        playsInline
        muted
        autoPlay
        loop
        preload="auto"
        ref={videoRef}
      />
      <div className="veil" />

      <div className="hero-content">
        <span className="eyebrow rise d1">Seoul — Since 2001</span>
        <h1 className="hero-title rise d2">LIBERZEN</h1>
        <p className="hero-sub rise d3">Honestly, Freely, Truthfully.</p>
        <Link to={`/shop/${CURRENT_YEAR}`} className="link-line rise d4">
          Discover the {CURRENT_YEAR} Collection
        </Link>
      </div>

      <button
        type="button"
        onClick={toggleSound}
        className="sound rise d4"
        aria-label={muted ? '소리 켜기' : '소리 끄기'}
      >
        <span className={`bars ${muted ? '' : 'playing'}`} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        Sound {muted ? 'Off' : 'On'}
      </button>

      <div className="scroll-cue" aria-hidden="true">
        <span />
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  position: relative;
  height: 100vh;
  height: 100svh;
  min-height: 560px;
  overflow: hidden;
  background: var(--ink);
  color: var(--white);

  .video-content {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    max-width: none;
    object-fit: cover;
    animation: settle 2.4s var(--ease) both;
  }
  @keyframes settle {
    from {
      transform: scale(1.08);
      opacity: 0;
    }
    to {
      transform: scale(1);
      opacity: 1;
    }
  }
  .veil {
    position: absolute;
    inset: 0;
    background: linear-gradient(
        180deg,
        rgba(0, 0, 0, 0) 45%,
        rgba(0, 0, 0, 0.55) 100%
      ),
      rgba(0, 0, 0, 0.12);
  }

  .hero-content {
    position: absolute;
    left: var(--gutter);
    right: var(--gutter);
    bottom: clamp(3.5rem, 9vh, 6rem);
    .eyebrow {
      color: rgba(255, 255, 255, 0.8);
    }
  }
  .hero-title {
    font-family: var(--font-sans);
    font-weight: 300;
    font-size: clamp(2.75rem, 11vw, 10rem);
    letter-spacing: 0.32em;
    margin: 1rem -0.32em 0.75rem 0;
    line-height: 1;
  }
  .hero-sub {
    font-family: var(--font-serif);
    font-style: italic;
    font-size: clamp(1.25rem, 2.2vw, 1.75rem);
    margin-bottom: 2rem;
  }

  .rise {
    opacity: 0;
    animation: rise 1.4s var(--ease) forwards;
  }
  .d1 {
    animation-delay: 0.6s;
  }
  .d2 {
    animation-delay: 0.8s;
  }
  .d3 {
    animation-delay: 1s;
  }
  .d4 {
    animation-delay: 1.2s;
  }

  .sound {
    position: absolute;
    right: var(--gutter);
    bottom: clamp(3.5rem, 9vh, 6rem);
    display: flex;
    align-items: center;
    gap: 0.75rem;
    background: transparent;
    border: none;
    color: var(--white);
    cursor: pointer;
    font-size: 0.6875rem;
    font-weight: 400;
    letter-spacing: var(--tracking);
    text-transform: uppercase;
  }
  .bars {
    display: flex;
    align-items: flex-end;
    gap: 2px;
    height: 10px;
    i {
      width: 1px;
      height: 3px;
      background: currentColor;
    }
    &.playing i {
      animation: eq 0.9s ease-in-out infinite alternate;
    }
    &.playing i:nth-child(2) {
      animation-delay: 0.3s;
    }
    &.playing i:nth-child(3) {
      animation-delay: 0.6s;
    }
  }
  @keyframes eq {
    from {
      height: 2px;
    }
    to {
      height: 10px;
    }
  }

  .scroll-cue {
    position: absolute;
    left: 50%;
    bottom: 0;
    width: 1px;
    height: 2.75rem;
    overflow: hidden;
    background: rgba(255, 255, 255, 0.25);
    span {
      position: absolute;
      inset: 0;
      background: var(--white);
      animation: cue 2.2s var(--ease) infinite;
    }
  }
  @keyframes cue {
    from {
      transform: translateY(-100%);
    }
    to {
      transform: translateY(100%);
    }
  }

  @media (max-width: 767px) {
    .sound {
      bottom: auto;
      top: calc(var(--nav-height) + 0.5rem);
    }
  }
`;
export default Video;
