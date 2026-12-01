import { Calculator } from 'lucide-react';

export default function Logo({ showSub = true }) {
  return (
    <span className="logo">
      <span className="logo__mark" aria-hidden="true">
        <Calculator size={21} strokeWidth={1.8} />
      </span>
      <span>
        <span className="logo__text">NOVA</span>
        {showSub && <span className="logo__sub">SHOE ACCOUNTING</span>}
      </span>
    </span>
  );
}
