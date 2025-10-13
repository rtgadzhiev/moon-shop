import logoImage from '@/assets/images/logo.svg';

export default function Logo({
  className,
  width = 145,
  height = 38,
  href = '#',
}) {
  return (
    <a className={className} href={href}>
      <img
        src={logoImage}
        alt="moon-shop logotype"
        width={width}
        height={height}
      />
    </a>
  );
}
