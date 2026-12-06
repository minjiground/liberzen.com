import React, {useRef, useState} from 'react';
import styled from 'styled-components';
import look1 from '../assets/looks/look-1.jpg';
import look2 from '../assets/looks/look-2.jpg';
import look3 from '../assets/looks/look-3.jpg';
import look4 from '../assets/looks/look-4.jpg';
import look5 from '../assets/looks/look-5.jpg';
import look6 from '../assets/looks/look-6.jpg';

const looks = [look2, look1, look3, look4, look5, look6];

const SWIPE_PX = 80;
const LEAVE_MS = 420;
const VISIBLE = 4;

// 맨 앞 카드를 옆으로 밀면 덱 맨 뒤로 보내는 카드 스택
const LookStack = () => {
  const [order, setOrder] = useState(looks.map((_, i) => i));
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [leaving, setLeaving] = useState(0); // -1 왼쪽, 1 오른쪽, 0 없음
  const startRef = useRef(null);

  const sendToBack = (dir) => {
    if (leaving) return;
    setLeaving(dir);
    setTimeout(() => {
      setOrder((prev) => [...prev.slice(1), prev[0]]);
      setLeaving(0);
      setDragX(0);
    }, LEAVE_MS);
  };

  const onPointerDown = (e) => {
    if (leaving) return;
    startRef.current = {x: e.clientX, y: e.clientY};
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e) => {
    if (!startRef.current) return;
    setDragX(e.clientX - startRef.current.x);
  };
  const onPointerUp = () => {
    if (!startRef.current) return;
    startRef.current = null;
    setDragging(false);
    if (Math.abs(dragX) > SWIPE_PX) sendToBack(Math.sign(dragX));
    else if (Math.abs(dragX) < 5) sendToBack(-1); // 클릭/탭
    else setDragX(0);
  };
  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'Enter') sendToBack(-1);
  };

  const cardStyle = (depth) => {
    if (depth === 0) {
      const x = leaving ? leaving * 130 : 0;
      const rotate = leaving ? leaving * 12 : dragX * 0.04;
      return {
        transform: leaving
          ? `translateX(${x}%) rotate(${rotate}deg)`
          : `translateX(${dragX}px) rotate(${rotate}deg)`,
        transition: dragging ? 'none' : undefined,
        opacity: leaving ? 0 : 1,
        zIndex: looks.length,
      };
    }
    // 앞 카드가 빠지는 동안 뒤 카드들이 한 칸씩 앞으로
    const d = leaving ? depth - 1 : depth;
    return {
      transform: `translate(${d * 14}px, ${d * 14}px) scale(${1 - d * 0.04})`,
      opacity: depth < VISIBLE ? 1 - d * 0.12 : 0,
      zIndex: looks.length - depth,
    };
  };

  return (
    <Wrapper>
      <div
        className="stack"
        tabIndex={0}
        role="button"
        aria-label="Next look"
        onKeyDown={onKeyDown}
      >
        {order.map((lookIndex, depth) => (
          <div
            key={lookIndex}
            className={`card ${depth === 0 ? 'top' : ''}`}
            style={cardStyle(depth)}
            {...(depth === 0 && {
              onPointerDown,
              onPointerMove,
              onPointerUp,
              onPointerCancel: onPointerUp,
            })}
          >
            <img
              src={looks[lookIndex]}
              alt={`Liberzen look ${lookIndex + 1}`}
              draggable={false}
            />
          </div>
        ))}
      </div>
      <div className="meta">
        <span>
          {String(order[0] + 1).padStart(2, '0')} /{' '}
          {String(looks.length).padStart(2, '0')}
        </span>
        <span>Drag ⟷</span>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  .stack {
    position: relative;
    aspect-ratio: 4 / 5;
    margin-right: 42px;
    margin-bottom: 42px;
    outline: none;
    user-select: none;
  }
  .card {
    position: absolute;
    inset: 0;
    overflow: hidden;
    background: var(--ink-soft);
    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.35);
    transform-origin: 50% 100%;
    transition: transform ${LEAVE_MS}ms var(--ease),
      opacity ${LEAVE_MS}ms var(--ease);
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      pointer-events: none;
      filter: saturate(0.8) contrast(1.05);
    }
  }
  .top {
    cursor: grab;
    touch-action: pan-y;
    &:active {
      cursor: grabbing;
    }
  }
  .meta {
    display: flex;
    justify-content: space-between;
    margin-right: 42px;
    font-size: 0.625rem;
    letter-spacing: var(--tracking);
    text-transform: uppercase;
    color: var(--stone);
  }
`;

export default LookStack;
