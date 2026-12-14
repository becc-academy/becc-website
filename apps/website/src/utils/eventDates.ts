export interface IEventDate {
  day: string;
  month: string;
  year: string;
}

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const monthIndex = (month: string): number => MONTHS.indexOf(month.slice(0, 3).toLowerCase());

/** Converts an event date such as { day: '22', month: 'Nov', year: '2025' } to a Date. */
export const toEventDate = ({ day, month, year }: IEventDate): Date =>
  new Date(Number(year), monthIndex(month), Number(day));

/** An event counts as past from the day after it takes place. */
export const isPastEvent = (date: IEventDate, today: Date = new Date()): boolean => {
  const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return toEventDate(date) < startOfToday;
};

/** Formats an event date as "22 November 2025". */
export const formatEventDate = (date: IEventDate): string => {
  const index = monthIndex(date.month);
  const monthName = index >= 0 ? MONTH_NAMES[index] : date.month;
  return `${Number(date.day)} ${monthName} ${date.year}`;
};

/** The year new events are announced for: next year from October onwards. */
export const upcomingEventsYear = (today: Date = new Date()): number =>
  today.getMonth() >= 9 ? today.getFullYear() + 1 : today.getFullYear();
