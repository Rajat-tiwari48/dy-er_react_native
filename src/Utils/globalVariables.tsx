// globalStore.ts

let GLOBAL_VARIABLE = false; // Initial value

// Getter to access the current value of GLOBAL_VARIABLE
export const getGlobalVariable = () => GLOBAL_VARIABLE;

// Setter to update the value of GLOBAL_VARIABLE
export const setGlobalVariable = (value: boolean) => {
  GLOBAL_VARIABLE = value;
};
