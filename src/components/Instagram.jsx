import { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { INSTAGRAM_POSTS as instagramPosts, SOCIAL } from '../config/site';

const PROFILE = SOCIAL.instagram;
const EMBED_SRC = 'https://www.instagram.com/embed.js';

// embed.js 가 blockquote 를 iframe 으로 바꿔치기하므로 React 가 관리하지 않도록 HTML 문자열로 넣는다
const embedHtml = (url) =>
  `<blockquote class="instagram-media" data-instgrm-permalink="${url}" data-instgrm-version="14"><a href="${url}" target="_blank" rel="noopener noreferrer">View this post on Instagram</a></blockquote>`;

const processEmbeds = () => {
  if (window.instgrm) {
    window.instgrm.Embeds.process();
    return;
  }
  if (document.querySelector(`script[src="${EMBED_SRC}"]`)) return;
  const script = document.createElement('script');
  script.src = EMBED_SRC;
  script.async = true;
  document.body.appendChild(script);
};

const AUTOPLAY_MS = 3500;
const USER_IDLE_MS = 5000;

const Instagram = () => {
  const sectionRef = useRef();
  const trackRef = useRef();
  const lastAutoRef = useRef(0);
  const lastUserRef = useRef(0);
  const jumpingRef = useRef(false);

  // 섹션이 화면에 가까워졌을 때만 embed.js 로드
  useEffect(() => {
    if (!instagramPosts.length) return;
    if (!('IntersectionObserver' in window)) {
      processEmbeds();
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          processEmbeds();
          observer.disconnect();
        }
      },
      {rootMargin: '600px'}
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // 무한 루프: 게시물을 두 번 렌더링하고, 한 묶음 너비만큼 지나면 같은 위치로 순간 이동
  const loopWidth = (track) =>
    track.children[instagramPosts.length].offsetLeft -
    track.children[0].offsetLeft;

  const wrap = (track) => {
    const width = loopWidth(track);
    if (track.scrollLeft >= width) track.scrollLeft -= width;
    else if (track.scrollLeft <= 0) track.scrollLeft += width;
    else return;
    // 순간 이동으로 생기는 scroll 이벤트는 한 번 무시 (되돌아 점프하는 핑퐁 방지)
    jumpingRef.current = true;
  };

  const slide = (dir) => {
    const track = trackRef.current;
    const card = track.firstElementChild;
    if (dir < 0 && track.scrollLeft <= 0) wrap(track);
    track.scrollBy({left: dir * (card.offsetWidth + 24), behavior: 'smooth'});
  };

  // 자동 이동: 마우스를 올려두거나 사용자가 직접 넘긴 직후에는 멈춤
  // (카드가 iframe 이라 mouseenter/leave 가 신뢰할 수 없어 :hover 로 확인)
  useEffect(() => {
    if (!instagramPosts.length) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => {
      const track = trackRef.current;
      if (track.matches(':hover')) return;
      if (Date.now() - lastUserRef.current < USER_IDLE_MS) return;
      lastAutoRef.current = Date.now();
      slide(1);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
    // eslint-disable-next-line
  }, []);

  const markUser = () => (lastUserRef.current = Date.now());
  const onScroll = () => {
    if (jumpingRef.current) {
      jumpingRef.current = false;
      return;
    }
    if (Date.now() - lastAutoRef.current > 1200) markUser();
    wrap(trackRef.current);
  };
  const slideByUser = (dir) => {
    markUser();
    slide(dir);
  };

  if (!instagramPosts.length) return null;

  return (
    <Wrapper className="section" ref={sectionRef}>
      <div className="section-center">
        <header className="head">
          <div>
            <span className="eyebrow">Instagram</span>
            <h3>@liberzen</h3>
          </div>
          <div className="controls">
            <button type="button" aria-label="이전 게시물" onClick={() => slideByUser(-1)}>
              ←
            </button>
            <button type="button" aria-label="다음 게시물" onClick={() => slideByUser(1)}>
              →
            </button>
            <a
              className="link-line"
              href={PROFILE}
              target="_blank"
              rel="noopener noreferrer"
            >
              Follow
            </a>
          </div>
        </header>
      </div>
      <div
        className="track"
        ref={trackRef}
        onScroll={onScroll}
        onTouchStart={markUser}
      >
        {[...instagramPosts, ...instagramPosts].map((url, index) => (
          <div
            className="card"
            key={`${url}-${index}`}
            aria-hidden={index >= instagramPosts.length}
            dangerouslySetInnerHTML={{__html: embedHtml(url)}}
          />
        ))}
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  background: var(--paper-deep);
  .head {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 2rem;
    margin-bottom: clamp(2rem, 5vw, 3.5rem);
    h3 {
      margin: 1rem 0 0;
    }
  }
  .controls {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    button {
      width: 44px;
      height: 44px;
      background: transparent;
      border: 1px solid var(--line);
      color: var(--ink);
      font-size: 0.875rem;
      cursor: pointer;
      transition: background 0.3s, color 0.3s;
      &:hover {
        background: var(--ink);
        color: var(--paper);
      }
    }
    .link-line {
      margin-left: 1.25rem;
    }
  }
  .track {
    --card-w: 340px;
    display: flex;
    gap: 24px;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scroll-padding: 0 var(--gutter);
    padding: 0 var(--gutter) 1rem;
    scrollbar-width: none;
    &::-webkit-scrollbar {
      display: none;
    }
  }
  /* 임베드 iframe 이 로딩 중 높이를 바꿔도 레이아웃이 밀리지 않도록 높이를 미리 고정
     (임베드 높이 ≈ 너비 × 1.25(4:5 사진) + 상하단 UI) */
  .card {
    flex: 0 0 var(--card-w);
    height: calc(var(--card-w) * 1.25 + 230px);
    overflow: hidden;
    scroll-snap-align: start;
    blockquote,
    iframe {
      margin: 0 !important;
      min-width: 0 !important;
      width: 100% !important;
      max-width: 100% !important;
      border: none !important;
      border-radius: 0 !important;
      box-shadow: none !important;
    }
    blockquote a {
      display: block;
      padding: 2rem;
      font-size: 0.6875rem;
      letter-spacing: var(--tracking);
      text-transform: uppercase;
    }
  }
  @media (min-width: 1440px) {
    .track {
      padding-left: calc((100vw - var(--max-width)) / 2 + var(--gutter));
    }
  }
  @media (max-width: 575px) {
    .controls button {
      display: none;
    }
    .track {
      --card-w: 82vw;
    }
  }
`;

export default Instagram;
