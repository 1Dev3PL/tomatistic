import classNames from 'classnames';
import styles from './DayCol.module.scss';
import { memo } from 'react';

type PropsType = {
  day: number;
  dateId: string;
  pomodorosCount: number;
  isToday: boolean;
  handleAddPomodoro: (dateId: string) => void;
  handleRemovePomodoro: (dateId: string) => void;
};

export const DayCol = memo((props: PropsType) => {
  const {
    day,
    dateId,
    pomodorosCount,
    isToday,
    handleAddPomodoro,
    handleRemovePomodoro,
  } = props;
  
  return (
    <div className={styles.dayCol} key={day}>
      <div className={styles.tomatoCount}>{pomodorosCount || 0}</div>
      <div className={styles.tomatoCol}>
        {Array.from({ length: pomodorosCount }).map((_, i) => (
          <button
            key={i}
            className={styles.tomato}
            onClick={() => handleRemovePomodoro(dateId)}
            tabIndex={-1}
            type="button"
          >
            🍅
          </button>
        ))}
      </div>
      <button
        className={classNames(styles.day, {
          [styles.today]: isToday,
        })}
        onClick={() => handleAddPomodoro(dateId)}
        disabled={pomodorosCount === 10}
      >
        {day}
      </button>
    </div>
  );
})
