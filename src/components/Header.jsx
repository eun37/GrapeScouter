import grapeIcon from '../assets/GrapeIcon.png';

export default function Header({ hidden, pages, reference, onOpen }) {
  const open = (id) => (e) => {
    e.stopPropagation();
    onOpen(id);
  };
  const tiles = pages.filter((page) => page.refKey);
  const notes = pages.find((page) => !page.refKey);

  return (
    <header className="header" hidden={hidden}>
      <img className="logo" src={grapeIcon} alt="" />
      <h1>과자 환산기</h1>
      <nav className="tiles">
        {tiles.map(({ id, title, ref, refKey }) => (
          <button key={id} type="button" className={`tile ${id}`} onClick={open(id)}>
            <span className="tile-title">{title}</span>
            <span className="tile-ref">
              {ref} = {reference[refKey] || '…'}
            </span>
          </button>
        ))}
      </nav>
      <button type="button" className="patch" onClick={open(notes.id)}>
        {notes.title}
      </button>
      <div className="notes">
        <p>API 점검 시간엔 작동하지 않을 수 있습니다.</p>
      </div>
    </header>
  );
}
