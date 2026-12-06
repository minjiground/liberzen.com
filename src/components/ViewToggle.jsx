import { BsFillGridFill, BsList } from 'react-icons/bs';
import styled from 'styled-components';

const OPTIONS = [
  { value: 'grid', label: '그리드 보기', Icon: BsFillGridFill },
  { value: 'list', label: '리스트 보기', Icon: BsList },
];

const ViewToggle = ({ view, onChange }) => (
  <Wrapper>
    <div className="btn-container" role="group" aria-label="보기 방식">
      {OPTIONS.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          className={view === value ? 'active' : undefined}
          aria-label={label}
          aria-pressed={view === value}
          onClick={() => onChange(value)}
        >
          <Icon />
        </button>
      ))}
    </div>
    <hr />
  </Wrapper>
);

const Wrapper = styled.section`
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  column-gap: 2rem;
  margin-bottom: 2rem;
  .btn-container {
    display: grid;
    grid-template-columns: 1fr 1fr;
    column-gap: 0.5rem;
    button {
      background: transparent;
      border: 1px solid var(--clr-black);
      color: black;
      width: 1.5rem;
      height: 1.5rem;
      border-radius: var(--radius);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      svg {
        font-size: 1rem;
      }
    }
    .active {
      background: var(--clr-black);
      color: white;
    }
  }
  @media (max-width: 576px) {
    grid-template-columns: 1fr;
    row-gap: 0.75rem;
    .btn-container {
      width: 50px;
    }
  }
`;

export default ViewToggle;
