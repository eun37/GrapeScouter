export default function Article({ title, hidden, active, onClose, children }) {
  return (
    <article className={active ? 'active' : undefined} hidden={hidden} onClick={(e) => e.stopPropagation()}>
      <h2>{title}</h2>
      {children}
      <button type="button" className="close" aria-label="닫기" onClick={onClose} />
    </article>
  );
}
