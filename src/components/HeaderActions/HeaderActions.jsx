import IconLink from '../ui/IconLink/IconLink';
import BurgerButton from '../ui/BurgerButton/BurgerButton';
import actions from '../../data/actionsItems';
import classes from './HeaderActions.module.css';

export default function HeaderActions() {
  return (
    <nav className={classes.actions}>
      <ul className={classes.list}>
        {actions.map(({ action, iconId, href }) => (
          <li className={classes.item} key={action}>
            <IconLink iconId={iconId} href={href} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
