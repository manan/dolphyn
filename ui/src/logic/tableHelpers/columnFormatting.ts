/* eslint-disable object-curly-newline */
import * as helpers from '@/helpers/commonFunctions';

export const isNumber = (str) => !Number.isNaN(str) && !Number.isNaN(parseFloat(str));

export const numberWithCommas = (x) => x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');

export const numberWithPercentage = (x) => {
  if (x === '' || x === 'NaN') return x;
  return `${parseFloat((x * 100).toString()).toFixed(2)}%`;
};

export const numberWithUSD = (x) => `$${x.toString()}`;

export const numberWithCAD = (x) => `CAD ${x.toString()}`;

export const numberWithEuro = (x) => `€ ${x.toString()}`;

export const formatValue = (x, format, type) => {
  if (type === 'Number') {
    if (!isNumber(x)) return x;
    if (format === 'numberWithCommas') return numberWithCommas(x);
    if (format === 'numberWithPercent') return numberWithPercentage(x);
    if (format === 'numberWithUSD') return numberWithUSD(x);
    if (format === 'numberWithCAD') return numberWithCAD(x);
    if (format === 'numberWithEuro') return numberWithEuro(x);
    return x;
  }

  const getPaddedValue = (val) => {
    let res = `${val}`;
    if (res.length < 2) { res = `0${res}`; }
    return res;
  };

  if (type === 'Date') {
    const d = new Date(x);
    const month = getPaddedValue(d.getMonth() + 1);
    const day = getPaddedValue(d.getDate());
    const year = d.getFullYear();
    const hour = getPaddedValue(d.getHours());
    const min = getPaddedValue(d.getMinutes());
    const sec = getPaddedValue(d.getSeconds());

    if (format === 'dateAndTime') return x;
    if (format === 'fullDate') {
      const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
      const temp = d.toLocaleDateString(undefined, options);
      return temp.split(' ').slice(1).join(' ');
    }
    if (format === 'time24h') return [hour, min, sec].join(':');
    if (format === 'time12h') return d.toLocaleTimeString('en-US');
    if (format === 'monthDateYearWithSlash') return [month, day, year].join('/');
    if (format === 'dateMonthYearWithSlash') return [day, month, year].join('/');
    if (format === 'yearMonthDateWithSlash') return [year, month, day].join('/');
    if (format === 'relativeDate') return helpers.readableDateOnly(d);
    if (format === 'relativeDateAndTime') return helpers.readableDate(d);
    if (format === 'fullDateAndTime') {
      const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
      const temp = d.toLocaleDateString(undefined, options);
      const datePart = temp.split(' ').slice(1).join(' ');
      const timePart = d.toLocaleTimeString('en-US');
      return `${datePart} ${timePart}`;
    }
    if (format === 'yearMonthDateWithSlashAndTime') {
      const datePart = [year, month, day].join('/');
      const timePart = d.toLocaleTimeString('en-US');
      return `${datePart} ${timePart}`;
    }
    return x;
  }
  return x;
};
