import { PERSIAN_MONTH_NAMES } from './constants';
import { farsiDigitsConverter } from './fa-to-en-numbers';

export const toPersianDateTime = (
  date?: string | Date,
  options?: { showDate?: boolean; showTime?: boolean },
) => {
  if (!date) return '';
  if (typeof date === 'string') {
    date = new Date(date);
  }
  let converted = '';
  if (!options || (options.showDate && options.showTime)) {
    converted = date
      .toLocaleDateString('fa-IR', {
        hour: 'numeric',
        minute: 'numeric',
      })
      .replace('،', '-');
  } else {
    const { showDate = true, showTime = true } = options;
    if (!showDate) {
      converted = date
        .toLocaleDateString('fa-IR', {
          hour: 'numeric',
          minute: 'numeric',
        })
        .replace('،', '-')
        .split(',')[1];
    }
    if (!showTime) {
      converted = date.toLocaleDateString('fa-IR', {}).replace('،', '-');
    }
  }

  return farsiDigitsConverter(converted);
};

export const formatPersianDate = (dateTime?: string) => {
  if (!dateTime) return '';
  const [year, month, day] = dateTime.split('-');
  const persianMonth = PERSIAN_MONTH_NAMES[+month - 1];
  return `${day} ${persianMonth} ${year}`;
};
