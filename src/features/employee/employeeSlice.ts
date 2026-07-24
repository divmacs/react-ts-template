import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { EmployeeData } from "../../types/employee";

export interface EmployeeState{
    selectedEmployee: EmployeeData | null;
}
const initialState: EmployeeState = {
    selectedEmployee: null,
}
const employeeSlice = createSlice({
    name: "employee", //name of the slice; Redux devtools show employee/selectEmployee
    initialState,
    reducers: {
        selectEmployee: (state, action: PayloadAction<EmployeeData>) => {
            state.selectedEmployee = action.payload;
        },
        clearSelectedEmployee: (state) => {
            state.selectedEmployee = null;
        },
    }
});

export const {selectEmployee, clearSelectedEmployee} = employeeSlice.actions;

export default employeeSlice.reducer;