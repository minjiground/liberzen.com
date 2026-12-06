import { BsGrid3X3Gap, BsLayoutSplit, BsPlayFill } from 'react-icons/bs';
import styled from 'styled-components';

const OPTIONS = [
  { value: 'show', label: '쇼 보기', text: 'Runway', Icon: BsPlayFill },
  { value: 'grid', label: '그리드 보기', text: 'All Looks', Icon: BsGrid3X3Gap },
  { value: 'list', label: '리스트 보기', text: 'Close-up', Icon: BsLayoutSplit },
];

const ViewToggle = ({ view, onChange }) => (
  <Wrapper>
    <div className="segmented" role="group" aria-label="보기 방식">
      {OPTIONS.map(({ value, label, text, Icon }) => (
        <button
          key={value}
          type="button"
          className={view === value ? 'active' : undefined}
          aria-label={label}
          aria-pressed={view === value}
          onClick={() => onChange(value)}
        >
          <Icon aria-hidden="true" />
          <span>{text}</span>
        </button>
      ))}
    </div>
  </Wrapper>
);

const Wrapper = styled.section`
  display: flex;
  justify-content: flex-end;
  margin-bottom: 2rem;

  .segmented {
    display: inline-flex;
    border: 1px solid var(--ink);
  }
  button {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    padding: 0.85rem 1.35rem;
    background: transparent;
    border: none;
    color: var(--ink);
    font-family: var(--font-sans);
    font-size: 0.6875rem;
    font-weight: 400;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    cursor: pointer;
    transition: background 0.3s, color 0.3s;
    & + button {
      border-left: 1px solid var(--ink);
    }
    svg {
      font-size: 0.875rem;
    }
    &:hover {
      background: var(--paper-deep);
    }
    &:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
    }
  }
  .active,
  .active:hover {
    background: var(--ink);
    color: var(--paper);
  }

  @media (max-width: 575px) {
    justify-content: stretch;
    .segmented {
      width: 100%;
    }
    button {
      flex: 1;
      justify-content: center;
      padding: 0.85rem 0.5rem;
      letter-spacing: 0.12em;
    }
  }
`;

export default ViewToggle;
