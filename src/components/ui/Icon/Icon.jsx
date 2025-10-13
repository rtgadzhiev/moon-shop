import { icon } from './Icon.module.css';

export default function Icon({ iconId, width = 20, height = 20 }) {
  return (
    <svg className={icon} width={width} height={height}>
      <use href={`/images/icons/sprite.svg#${iconId}`}></use>
    </svg>
  );
}
