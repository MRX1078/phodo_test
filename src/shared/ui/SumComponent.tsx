import React, { useState } from 'react';
import { Icon } from './Icon';
import { useTranslation } from 'react-i18next';

interface SumComponentProps {
  sum: number;
  discount?: number;
  items: { name: string; price: number }[];
}

export const SumComponent: React.FC<SumComponentProps> = ({
  sum,
  discount = 0,
  items,
}) => {
  const [expanded, setExpanded] = useState(false);
  const { t } = useTranslation('common');

  // Рассчитываем промежуточную сумму

  return (
    <div className="bg-grey-16 flex w-full flex-col items-start justify-center rounded-2xl px-6 py-5 backdrop-blur-sm">
      <div className="flex w-full flex-row items-center gap-4">
        <div className="flex w-full items-center justify-between text-2xl font-bold">
          <span>{t('sum')}</span>
          <span>{sum.toFixed(2)} ₽</span>
        </div>
        <div className="bg-grey-16 flex h-8 w-8 shrink-0 items-center justify-center rounded-4xl backdrop-blur-sm">
          <Icon
            type="arrow"
            size={14}
            onClick={() => setExpanded(!expanded)}
            className={`overflow-hidden transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
          />
        </div>
      </div>

      <div className={`flex w-full flex-col gap-4 ${expanded ? 'mt-6' : ''}`}>
        {/* Раскрывающаяся секция с деталями */}
        <div
          className={`overflow-hidden transition-all duration-300 ${expanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
        >
          <div className="flex flex-col gap-4">
            {/* Список услуг */}
            {items.map((item, index) => (
              <div key={index} className="flex justify-between text-lg">
                <span className="max-w-[390px] truncate">{item.name}</span>
                <span>{item.price.toFixed(2)} ₽</span>
              </div>
            ))}

            {/* Скидка (если есть) */}
            {discount > 0 && (
              <div className="flex justify-between text-lg text-red-500">
                <span>{t('sum.discount')}</span>
                <span>-{discount.toFixed(2)} ₽</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
