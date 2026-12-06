import React from 'react';
import styled from 'styled-components';
import video from '../assets/story.mp4';
import poster from '../assets/story-poster.jpg';

const Story = () => {
  return (
    <Wrapper>
      <video
        className="video-content"
        src={video}
        poster={poster}
        playsInline
        muted={true}
        autoPlay={true}
        loop
      />
      <div className="veil" />
      <div className="content section-center">
        <p>
          Life is more beautiful
          <br />
          <em>with Liberzen.</em>
        </p>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  position: relative;
  height: 90vh;
  min-height: 520px;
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
  }
  .veil {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.25);
  }
  .content {
    position: relative;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
  }
  p {
    margin: 0;
    font-family: var(--font-serif);
    font-weight: 300;
    font-size: clamp(2.25rem, 5vw, 4.5rem);
    line-height: 1.15;
    em {
      font-style: italic;
    }
  }
`;
export default Story;
