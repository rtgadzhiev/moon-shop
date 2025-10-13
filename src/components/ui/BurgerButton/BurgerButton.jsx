import classes from './BurgerButton.module.css';

export default function BurgerButton({ onClick }) {
  return (
    <button className={classes.burgerButton} onClick={onClick}>
      <span></span>
      <span></span>
      <span></span>
    </button>
  );
}
