import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import { sleep } from "../utils/sleep";
import { EmployeeSearch } from "./EmployeeSearch";
import { useDebounce } from "../hooks/useDebounce";
// import { EmployeeDetails } from "./EmployeeDetails";
import type { EmployeeData } from "../types/employee";
import { useDispatch } from "react-redux";
import { type AppDispatch } from "../app/store";
import { selectEmployee } from "../features/employee/employeeSlice";
import { EmployeeDetails } from "./EmployeeDetails";

export const EmployeeList = () => {
  const [employees, setEmployees] = useState<EmployeeData[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const debounceSearchName = useDebounce<string>(name, 1000);
  const debounceSearchEmail = useDebounce<string>(email, 1000);
  /* const handleNameSearch = (e: ChangeEvent<HTMLInputElement>): void => {
    setName(e.target.value);
  }; */

  /* Employee details using props*/
/*   const [selectedEmployee, setSelectedEmployee] = useState<EmployeeData | null>(
    null,
  ); */

  /* Redux tool kit */
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    const fetchEmployees = async (): Promise<void> => {
      setLoading(true);
      await sleep(3000);
      const response = await axios.get<EmployeeData[]>(
        "https://jsonplaceholder.typicode.com/users",
      );
      setLoading(false);
      setEmployees(response.data);
    };

    fetchEmployees();
  }, []);

  const filteredEmployees = useMemo<EmployeeData[]>(() => {
    if (debounceSearchName.trim() == "" && debounceSearchEmail.trim() == "") {
      return employees;
    }
    console.log("calling filter");
    if (debounceSearchName.trim() != "") {
      return employees.filter((emp) =>
        emp.name.toLowerCase().includes(debounceSearchName.toLowerCase()),
      );
    }
    if (debounceSearchEmail.trim() != "") {
      return employees.filter((emp) =>
        emp.email.toLowerCase().includes(debounceSearchEmail.toLowerCase()),
      );
    }
    // Fallback to empty array if nothing matches filters, but ensure an array is always returned
    return employees;
  }, [employees, debounceSearchName, debounceSearchEmail]);

/*   const handleEmployeeDetails = (employee: EmployeeData) => {
    setSelectedEmployee(employee);
  };

  const handleCloseDialog = () => {
    setSelectedEmployee(null);
  }; */

  return loading ? (
    <p>Loading...</p>
  ) : (
    <div className="list">
      <h1>Employees List</h1>
      <EmployeeSearch
        onSearchNameChange={setName}
        onSearchEmailChange={setEmail}
      />
      <ol>
        {filteredEmployees.length > 0 ? (
          filteredEmployees.map((employee) => (
            <li
              key={employee.id}
              // onClick={()=>handleEmployeeDetails(employee)}
              onClick={() => dispatch(selectEmployee(employee))}
            >
              <p>
                Employee Name: <span>{employee.name}</span>
              </p>
              <p>
                Username: <span>{employee.username}</span>
              </p>
              <p>
                Email: <span>{employee.email}</span>
              </p>
              <p>
                Website: <span>{employee.website}</span>
              </p>
              <p>
                Company:
                <span>{employee.company.name}</span>
              </p>
            </li>
          ))
        ) : (
          <p>No Employees found.</p>
        )}
      </ol>
      {/* Employee details dialog */}
      {/* {selectedEmployee && <EmployeeDetails employee={selectedEmployee} onClose={handleCloseDialog}/>} */}
      <EmployeeDetails />
    </div>
  );
};
