import React, {useEffect, useRef} from 'react';
import {Link} from 'react-router-dom';
import styled from 'styled-components';
import video from '../assets/story.mp4';
import poster from '../assets/story-poster.jpg';

const LINES = ['Any designs,', 'any patterns,', 'any fabrics.'];

// a~b 구간에서 0→1 로 증가하는 진행도
const segment = (p, a, b) => Math.min(Math.max((p - a) / (b - a), 0), 1);

// 스크롤 진행도에 따라: 글자 안 영상 → 글자 확대·소멸 → 풀스크린 영상 위 문구 등장
const Manifesto = () => {
  const sectionRef = useRef();
  const wordRef = useRef();
  const anchorRef = useRef();

  useEffect(() => {
    const section = sectionRef.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
      .matches;
    let frame = 0;

    // 글자 'I' 획을 향해 확대되도록 transform-origin 지정
    const setOrigin = () => {
      const word = wordRef.current.getBoundingClientRect();
      const anchor = anchorRef.current.getBoundingClientRect();
      const x = anchor.left + anchor.width / 2 - word.left;
      const y = anchor.top + anchor.height / 2 - word.top;
      wordRef.current.style.transformOrigin = `${x}px ${y}px`;
    };

    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const range = section.offsetHeight - window.innerHeight;
      const p = reduced ? 1 : segment(-rect.top / range, 0, 1);
      const zoom = segment(p, 0.12, 0.5);
      section.style.setProperty('--zoom', 1 + zoom * zoom * 18);
      section.style.setProperty('--knockout', 1 - segment(p, 0.3, 0.48));
      section.style.setProperty('--dim', segment(p, 0.42, 0.6) * 0.45);
      section.style.setProperty('--hint', 1 - segment(p, 0.05, 0.15));
      LINES.forEach((_, i) => {
        section.style.setProperty(
          `--l${i}`,
          segment(p, 0.5 + i * 0.08, 0.58 + i * 0.08)
        );
      });
      section.style.setProperty('--rest', segment(p, 0.76, 0.86));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      setOrigin();
      onScroll();
    };

    setOrigin();
    update();
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <Wrapper ref={sectionRef}>
      <div className="stage">
        <video
          className="film"
          src={video}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="dim" />

        <div className="knockout" aria-hidden="true">
          <span className="word" ref={wordRef}>
            L<span ref={anchorRef}>I</span>BERZEN
          </span>
        </div>
        <div className="hint">
          <span className="eyebrow">The Philosophy — Scroll to enter</span>
          <span className="cue" />
        </div>

        <div className="copy">
          <span className="eyebrow" style={{opacity: 'var(--l0)'}}>
            The Philosophy
          </span>
          <h2>
            {LINES.map((line, i) => (
              <span
                key={line}
                className="line"
                style={{
                  opacity: `var(--l${i})`,
                  transform: `translateY(calc((1 - var(--l${i})) * 40px))`,
                }}
              >
                {i === 2 ? <em>{line}</em> : line}
              </span>
            ))}
          </h2>
          <div className="rest">
            <p className="kr">
              이를 리버젠식으로 자르고, 박고, 다듬어
              <br />
              저마다의 다움으로.
            </p>
            <Link to="/about" className="link-line">
              Our Story
            </Link>
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  --zoom: 1;
  --knockout: 1;
  --dim: 0;
  --hint: 1;
  --l0: 0;
  --l1: 0;
  --l2: 0;
  --rest: 0;
  position: relative;
  height: 340vh;
  background: var(--ink);

  .stage {
    position: sticky;
    top: 0;
    height: 100vh;
    height: 100svh;
    overflow: hidden;
  }
  .film {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    max-width: none;
    object-fit: cover;
  }
  .dim {
    position: absolute;
    inset: 0;
    background: #000;
    opacity: var(--dim);
  }

  /* 아이보리 판에 검은 글자 → screen 블렌드로 글자 부분만 영상이 비침 */
  .knockout {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    background: var(--paper);
    mix-blend-mode: screen;
    opacity: var(--knockout);
    pointer-events: none;
  }
  .word {
    display: block;
    color: #000;
    font-family: var(--font-sans);
    font-weight: 500;
    font-size: 21vw;
    letter-spacing: 0.01em;
    line-height: 1;
    transform: scale(var(--zoom));
    will-change: transform;
  }

  .hint {
    position: absolute;
    left: var(--gutter);
    right: var(--gutter);
    bottom: clamp(2rem, 6vh, 3.5rem);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    opacity: calc(var(--hint) * var(--knockout));
    .eyebrow {
      color: var(--ink);
    }
    .cue {
      width: 1px;
      height: 2.5rem;
      background: linear-gradient(var(--ink), transparent);
    }
  }

  .copy {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 0 var(--gutter);
    color: var(--white);
    text-align: center;
    pointer-events: none;
    .eyebrow {
      color: rgba(255, 255, 255, 0.75);
    }
  }
  h2 {
    margin: 1.5rem 0 2.5rem;
    font-size: clamp(2.75rem, 8vw, 7.5rem);
    line-height: 1.02;
  }
  .line {
    display: block;
    em {
      font-style: italic;
    }
  }
  .rest {
    opacity: var(--rest);
    transform: translateY(calc((1 - var(--rest)) * 24px));
    pointer-events: auto;
    .kr {
      font-size: clamp(1rem, 1.6vw, 1.25rem);
      line-height: 2.1;
      color: rgba(255, 255, 255, 0.85);
      margin-bottom: 2rem;
    }
  }

  @media (max-width: 767px) {
    height: 300vh;
    .word {
      font-size: 22vw;
    }
  }
`;

export default Manifesto;
