import type { AppThunk } from "../../../store/store";
import { savePomodoros } from "../utils/utils";
import { addPomodoro, removePomodoro } from "./pomodoro.slice";

export const addPomodoroThunk = (dateId: string): AppThunk => (dispatch, getState) => {
    dispatch(addPomodoro({dateId: dateId}));
    savePomodoros(getState().pomodoros);
} 

export const removePomodoroThunk = (dateId: string): AppThunk => (dispatch, getState) => {
    dispatch(removePomodoro({dateId: dateId}));
    const audio = new Audio('/sounds/pop-sound.mp3');
    audio.play();
    savePomodoros(getState().pomodoros);
} 