import gravityLogo from '../assets/gravity-logo.png';

interface LogoProps {
  /** Πλευρά του τετραγώνου του λογοτύπου σε pixel. */
  size: number;
  className?: string;
}

/**
 * Το λογότυπο χωρίς φόντο. Το αρχείο έχει διάφανο υπόβαθρο και ανοιχτά
 * γράμματα, ώστε να διαβάζεται κατευθείαν πάνω στο σκούρο φόντο του σάιτ.
 */
const Logo = ({ size, className = '' }: LogoProps) => (
  <img
    src={gravityLogo}
    alt="Κέντρο Ειδικών Θεραπειών Gravity Περιστέρι"
    width={size}
    height={size}
    className={`shrink-0 object-contain ${className}`}
    style={{ width: size, height: size }}
  />
);

export default Logo;
