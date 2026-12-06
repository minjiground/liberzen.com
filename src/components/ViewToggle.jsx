import styled from 'styled-components';

const OPTIONS = [
  { value: 'grid', label: '그리드 보기', text: 'Grid' },
  { value: 'list', label: '리스트 보기', text: 'Large' },
];

const ViewToggle = ({ view, onChange }) => (
  <Wrapper>
    <div className="btn-container" role="group" aria-label="보기 방식">
      <span className="eyebrow" aria-hidden="true">
        View
      </span>
      {OPTIONS.map(({ value, label, text }) => (
        <button
          key={value}
          type="button"
          className={view === value ? 'active' : undefined}
          aria-label={label}
          aria-pressed={view === value}
          onClick={() => onChange(value)}
        >
          {text}
        </button>
      ))}
    </div>
  </Wrapper>
);

const Wrapper = styled.section`
  display: flex;
  justify-content: flex-end;
  margin-bottom: 2rem;

  .btn-container {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    button {
      background: transparent;
      border: none;
      padding: 0 0 0.2rem;
      border-bottom: 1px solid transparent;
      font-size: 0.6875rem;
      font-weight: 400;
      letter-spacing: var(--tracking);
      text-transform: uppercase;
      color: var(--stone);
      cursor: pointer;
      transition: color 0.3s;
      &:hover {
        color: var(--ink);
      }
    }
    .active {
      color: var(--ink);
      border-bottom-color: var(--ink);
    }
  }
`;

export default ViewToggle;
