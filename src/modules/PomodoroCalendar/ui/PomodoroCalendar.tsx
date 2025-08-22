import { useRef, useMemo, useLayoutEffect, useCallback } from 'react';
import styles from './PomodoroCalendar.module.scss';
import { useAppDispatch, useAppSelector } from '../../../store/store';
import { selectPomodoros } from '../model/pomodoro.slice';
import { addPomodoroThunk, removePomodoroThunk } from '../model/thunks.ts';
import { DayCol } from './DayCol';
import { getCurrentDateId, getMonthsData } from '../utils/utils.ts';
import { monthNames } from '../constants/constants.ts';

const PomodoroCalendar = () => {
  const pomodoros = useAppSelector(selectPomodoros);
  const dispatch = useAppDispatch();
  const todayId = getCurrentDateId()

  const months = useMemo(() => getMonthsData(), [todayId]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = scrollRef.current.scrollWidth;
    }
  }, []);

  const handleAddPomodoro = useCallback((dateId: string) => {
      dispatch(addPomodoroThunk(dateId));
  }, [dispatch])

  const handleRemovePomodoro = useCallback((dateId: string) => {
    dispatch(removePomodoroThunk(dateId));
  }, [dispatch])

  return (
    <div className={styles.container}>
      <div className={styles.scrollRow} ref={scrollRef}>
        {months.map(({ year, month, days }) => (
          <div className={styles.monthBlock} key={`${year}-${month}`}>
            <div className={styles.daysRow}>
              {days.map((day) => {
                const dateId = `${year}-${month}-${day}`;

                return <DayCol
                  key={dateId}
                  day={day}
                  dateId={dateId}
                  pomodorosCount={pomodoros[dateId] || 0}
                  isToday={dateId == todayId}
                  handleAddPomodoro={handleAddPomodoro}
                  handleRemovePomodoro={handleRemovePomodoro}
                />
              })}
            </div>
            <div className={styles.monthName}>
              {monthNames[month]} {year}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PomodoroCalendar;
