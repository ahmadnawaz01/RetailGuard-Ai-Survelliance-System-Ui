import { useCountUp } from '../../hooks/useCountUp';

interface CountUpProps {
  to: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
  settleImmediately?: boolean;
}

/** Count-up number with tabular figures. Settles at the final value in Gallery mode. */
export default function CountUp({ to, duration = 1400, suffix = '', prefix = '', className = '', settleImmediately = false }: CountUpProps) {
  const value = useCountUp(to, duration, settleImmediately);
  return (
    <span className={`cs-num ${className}`}>
      {prefix}
      {value.toLocaleString('en-US')}
      {suffix}
    </span>
  );
}
