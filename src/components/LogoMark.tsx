import gravityLogo from '../assets/gravity-logo.png';

interface LogoMarkProps {
  /** Διάμετρος του κύκλου σε pixel. */
  size: number;
  className?: string;
}

/**
 * Το λογότυπο μέσα σε λευκό κύκλο. Το λογότυπο έχει σκούρα γράμματα και
 * διάφανο φόντο, οπότε χρειάζεται λευκό υπόβαθρο για να διαβάζεται πάνω
 * στο σκούρο φόντο του σάιτ. Το περιθώριο κρατά τις άκρες του λογοτύπου
 * μέσα στον κύκλο.
 */
const LogoMark = ({ size, className = '' }: LogoMarkProps) => (
  <span
    className={`inline-flex shrink-0 items-center justify-center rounded-full bg-white ${className}`}
    style={{ width: size, height: size, padding: Math.round(size * 0.07) }}
  >
    <img
      src={gravityLogo}
      alt="Κέντρο Ειδικών Θεραπειών Gravity Περιστέρι"
      width={320}
      height={320}
      className="h-full w-full object-contain"
    />
  </span>
);

export default LogoMark;
