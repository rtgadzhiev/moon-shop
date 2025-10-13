import { link } from './Link.module.css';

export default function Link({ href = '#', className, children }) {
  return (
    <a className={`${link} ${className}`} href={href}>
      {children}
    </a>
  );
}
