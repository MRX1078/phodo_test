/** Импорт иконок */
import SettingsIcon from '@shared/assets/img/settings.svg?react';
import RuIcon from '@shared/assets/img/ru.svg?react';
import EnIcon from '@shared/assets/img/en.svg?react';
import LockIcon from '@shared/assets/img/lock.svg?react';
import CloseIcon from '@shared/assets/img/xcross.svg?react';
import TrashIcon from '@shared/assets/img/trash.svg?react';
import EyeIcon from '@shared/assets/img/eye.svg?react';
import PlusIcon from '@shared/assets/img/plus.svg?react';
import MinusIcon from '@shared/assets/img/minus.svg?react';
import ArrowIcon from '@shared/assets/img/arrow.svg?react';
import CartIcon from '@shared/assets/img/cart.svg?react';
import cn from 'classnames';
import React from 'react';

/** Типы */
export type IconType =
  | 'settings'
  | 'en'
  | 'ru'
  | 'lock'
  | 'close'
  | 'trash'
  | 'eye'
  | 'plus'
  | 'minus'
  | 'arrow'
  | 'cart';

/** Пропсы компонента */
interface IconProps {
  type: IconType;
  onClick?: React.MouseEventHandler<HTMLDivElement> | (() => void);
  className?: string;
  svgClassName?: string;
  size?: number | string;
  color?: string;
  stroke?: string;
  activeColor?: string;
  activeStroke?: string;
  active?: boolean;
  border?: boolean;
  /** ARIA-роль для доступности */
  role?: string;
  /** Текст для доступности */
  ariaLabel?: string;
}

/** Маппинг иконок */
const iconMap: Record<IconType, React.FC<React.SVGProps<SVGSVGElement>>> = {
  settings: SettingsIcon,
  en: EnIcon,
  ru: RuIcon,
  lock: LockIcon,
  close: CloseIcon,
  trash: TrashIcon,
  eye: EyeIcon,
  plus: PlusIcon,
  minus: MinusIcon,
  arrow: ArrowIcon,
  cart: CartIcon,
};

export const Icon: React.FC<IconProps> = ({
  type,
  onClick,
  className = '',
  svgClassName = '',
  size = 24,
  color = 'currentColor',
  stroke = 'none',
  activeColor = '#000',
  activeStroke = '#000',
  active = false,
  border = false,
  role = 'button',
  ariaLabel = type,
}) => {
  const SvgIcon = iconMap[type];

  // Обработчик для touch-событий

  return (
    <span
      role={role}
      aria-label={ariaLabel}
      tabIndex={onClick ? 0 : undefined}
      className={cn(
        `inline-flex items-center justify-center overflow-hidden select-none`,
        {
          'cursor-pointer': onClick,
        },
        className,
      )}
      style={{
        width: size,
        height: size,
        color: active ? activeColor : color,
        border: border ? '2px solid' : 'none',
        borderColor: active ? activeColor : color,
        padding: border ? '10px' : '0',

        touchAction: 'manipulation', // Оптимизация для мобильных устройств
      }}
      onClick={onClick}
      onKeyDown={(e) => {
        // Обработка нажатия Enter/Space для доступности
        if ((e.key === 'Enter' || e.key === ' ') && onClick) {
          e.preventDefault();
          onClick(e as any);
        }
      }}
    >
      <SvgIcon
        width={size}
        height={size}
        className={svgClassName}
        stroke={active ? activeStroke : stroke}
        aria-hidden="true" // Скрываем от скринридеров, так как текст уже есть в aria-label
      />
    </span>
  );
};
