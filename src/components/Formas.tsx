// Formas gráficas tiradas da logo: o sol amarelo e o quarto de círculo.

export function Sol({ className = "", cor = "#fdd402" }: { className?: string; cor?: string }) {
  const pontas = 16;
  const pts: string[] = [];
  for (let i = 0; i < pontas * 2; i++) {
    const r = i % 2 === 0 ? 50 : 30;
    const a = (Math.PI * i) / pontas - Math.PI / 2;
    pts.push(`${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`);
  }
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <polygon points={pts.join(" ")} fill={cor} />
    </svg>
  );
}

export function Arco({ className = "", cor = "#02a793" }: { className?: string; cor?: string }) {
  // Anel aberto, como o "G" da logo.
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path d="M0 50 A50 50 0 1 0 50 0 L50 28 A22 22 0 1 1 28 50 Z" fill={cor} />
    </svg>
  );
}
