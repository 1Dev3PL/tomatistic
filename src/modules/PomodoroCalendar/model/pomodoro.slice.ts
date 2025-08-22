import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { loadPomodoros } from '../utils/utils';

type PomodorosState = Record<string, number>;

const initialPomodorosState: PomodorosState = loadPomodoros();

export const pomodorosSlice = createSlice({
  name: 'pomodoros',
  initialState: initialPomodorosState,
  selectors: {
    selectPomodoros: (state) => state,
  },
  reducers: {
    addPomodoro: (state, action: PayloadAction<{ dateId: string }>) => {
      state[action.payload.dateId] = (state[action.payload.dateId] || 0) + 1;
    },
    removePomodoro: (state, action: PayloadAction<{ dateId: string }>) => {
      const nextCount = state[action.payload.dateId] - 1;

      if (nextCount == 0) {
        delete state[action.payload.dateId];
      } else {
        state[action.payload.dateId] = nextCount;
      }
    },
  },
});

export const { addPomodoro, removePomodoro } = pomodorosSlice.actions;

export const { selectPomodoros } = pomodorosSlice.selectors;
