// define action constants here
export const START_TIMER = "START TIMER";
export const PAUSE_TIMER = "PAUSE TIMER";
export const RESET_TIMER = "RESET TIMER";
export const INCREMENT_TIMER = "INCREMENT TIMER";

// define action creators here
export const startTimer = () => ({type:START_TIMER});
export const pauseTimer = () => ({type:PAUSE_TIMER});
export const resetTimer = () => ({type:RESET_TIMER});
export const incrementTimer = () => ({type:INCREMENT_TIMER});
