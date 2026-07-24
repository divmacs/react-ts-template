import { useDispatch, useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "../app/store";
import { clearSelectedEmployee } from "../features/employee/employeeSlice";

/* type EmployeeDetailsProps = {
  employee: EmployeeData;
  onClose: () => void;
}; */

export const EmployeeDetails = (/* { employee, onClose }: EmployeeDetailsProps */) => {
    const dispatch = useDispatch<AppDispatch>();
    const employee = useSelector(
        (state: RootState) => state.employee.selectedEmployee
    );
  return (
    <>
      {employee && (<dialog open>
        <button className="dialog-close" onClick={() => dispatch(clearSelectedEmployee())}>
          X
        </button>
        <div className="dialog-content">
          <p>
            <label>Employee ID:</label> <span>{employee?.id}</span>
          </p>
          <p>
            <label>Employee Name:</label> <span>{employee?.name}</span>
          </p>
          <p>
            <label>Username:</label> <span>{employee?.username}</span>
          </p>
          <p>
            <label>Email:</label> <span>{employee?.email}</span>
          </p>
          <p>
            <label>Phone:</label> <span>{employee?.phone}</span>
          </p>
          <p>
            <label>Website:</label> <span>{employee?.website}</span>
          </p>
          <p>
            <label>Company:</label>
            <span>{employee?.company.name}</span>
          </p>
          <div>
            <p>
              <label>Address:</label>
            </p>
            <label>City:</label> <p>{employee?.address.city}</p>
            <label>Zip:</label> <p>{employee?.address.zipcode}</p>
            <p>
              <label>Location:</label>{" "}
            </p>
            <span>
              <label>Latitude:</label> {employee?.address.geo.lat}
            </span>
            {";"}
            <span>
              <label>Longitude:</label> {employee?.address.geo.lng}
            </span>
          </div>
        </div>
      </dialog>)}
    </>
  );
};
