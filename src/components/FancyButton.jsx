import { useState } from "react";

export default function FancyButton({ label = "Klik" }) {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)} style={{ padding: '0.6rem 1rem', borderRadius: '8px', border: '1px solid #e5e7eb', cursor: 'pointer' }}>
      {label} ({count})
    </button>
  );
}
