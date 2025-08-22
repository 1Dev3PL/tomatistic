const TOMATOES_KEY = 'pomodoro_tomatoes';

export const loadPomodoros = (): Record<string, number> => {
  try {
    const raw = localStorage.getItem(TOMATOES_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    console.error('Ошибка загрузки данных из localStorage:', e);
    return {};
  }
};

export const savePomodoros = (pomodoros: Record<string, number>) => {
  try {
    localStorage.setItem(TOMATOES_KEY, JSON.stringify(pomodoros));
  } catch (e) {
    console.error('Ошибка сохранения данных в localStorage:', e);
  }
};

export const getCurrentDateId = () => {
  const now = new Date();

  return `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;
}

type Month = {
  year: number;
  month: number;
  days: number[]
}

export const getMonthsData = () => {
  const now = new Date();
  const months: Month[] = [];
  const startYear = 2025;
  const currYear = now.getFullYear();
  const currMonth = now.getMonth();

  for (let year = startYear; year <= currYear; year++) {
    const monthEnd = year === currYear ? currMonth : 11;

    for (let month = 0; month <= monthEnd; month++) {
      let daysInMonth = new Date(year, month + 1, 0).getDate();

      if (year === currYear && month === currMonth) {
        daysInMonth = now.getDate();
      }
      months.push({
        year,
        month,
        days: Array.from({ length: daysInMonth }, (_, i) => i + 1),
      });
    }
  }

  return months;
}
