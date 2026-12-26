import { useState } from 'react';

export function PaymentForm() {
  const [error, setError] = useState(false);
  const [card, setCard] = useState('');

  const pay = async () => {
    const res = await fetch('/api/pay', { method: 'POST', body: JSON.stringify({ card }) });
    if (!res.ok) { setError(true); setCard(''); return; }
    location.href = '/done';
  };

  return (
    <form onSubmit={(e) => { e.preventDefault(); pay(); }}>
      <input placeholder="Card number" value={card} onChange={(e) => setCard(e.target.value)} style={{ borderColor: error ? 'red' : '#ccc' }} />
      <input placeholder="MM/YY" />
      <input placeholder="CVC" />
      {error && <p style={{ color: 'red' }}>Something went wrong.</p>}
      <button type="submit">Pay</button>
    </form>
  );
}
