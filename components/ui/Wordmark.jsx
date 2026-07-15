export default function Wordmark({ className = "" }) {
  return (
    <span className={`font-display text-2xl text-on-surface ${className}`}>
      <span className="font-extrabold">ef</span>
      <span className="font-light">shop</span>
    </span>
  );
}
