import Link from '../Link/Link';
import Icon from '../Icon/Icon';
import { icon } from './IconLink.module.css';

export default function IconLink({ iconId, href = '#' }) {
  return (
    <Link href={href}>
      <Icon className={icon} iconId={iconId} />
    </Link>
  );
}
