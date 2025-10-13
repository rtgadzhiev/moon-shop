import navigationItems from '../../data/navigationItems';
import Link from '../ui/Link/Link';
import classes from './Navigation.module.css';

export default function Navigation({ isOpen }) {
  return (
    <nav className={`${classes.menu} ${isOpen ? classes.isOpen : ''}`}>
      <ul className={classes.list}>
        {navigationItems.map(({ id, label, href }) => (
          <li key={id}>
            <Link className={classes.link} href={href}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
