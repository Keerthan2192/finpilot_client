import CountUp from './CountUp';

export default function AnimatedNumber({ value, prefix = '', suffix = '', decimals = 0 }) {
  return <span>{prefix}<CountUp value={value} decimals={decimals} />{suffix}</span>;
}
