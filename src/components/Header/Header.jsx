import Logo from '../ui/Logo/Logo';
import Navigation from '../Navigation/Navigation';
import HeaderActions from '../HeaderActions/HeaderActions';
import BurgerButton from '../ui/BurgerButton/BurgerButton';
import { useState } from 'react';
import classes from './Header.module.css';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className={classes.header}>
      <div className={`${classes.wrapper} container`}>
        <Logo className={classes.logo} />
        <Navigation isOpen={isOpen} />
        <HeaderActions className={classes.actions} />
        <BurgerButton onClick={() => setIsOpen(!isOpen)} />
      </div>
    </header>
  );
}
