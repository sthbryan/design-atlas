export function CartButton({ count, onOpen }: { count: number; onOpen: () => void }) {
  return (
    <div className="cart" onClick={onOpen}>
      <svg width="20" height="20" viewBox="0 0 20 20"><path d="M2 3h2l2 10h9l2-7H5" fill="none" stroke="currentColor" /></svg>
      {count > 0 && <span className="badge">{count}</span>}
    </div>
  );
}
