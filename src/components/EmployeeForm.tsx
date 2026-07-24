import { useState } from "react";

interface EmployeeFormData {
  name: string;
  email: string;
  department: string;
}
interface EmployeeErrors {
  name?: string;
  email?: string;
  department?: string;
}
const initValues: EmployeeFormData = {
  name: "",
  email: "",
  department: "",
};

export const EmployeeForm: React.FC = () => {
  const [formData, setFormData] = useState<EmployeeFormData>(initValues);
  const [errors, setErrors] = useState<EmployeeErrors>({});
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ): void => {
    const { name, value } = event.target; //we should have name attr in input element

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const validationErrors: EmployeeErrors = {};
    if (!formData.name.trim()) {
      validationErrors.name = "Name is required";
    }
    if (!formData.email.trim()) {
      validationErrors.email = "Email is required";
    }
    if (!formData.department.trim()) {
      validationErrors.department = "Department is required";
    }
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    setFormData(formData);
    setSubmitted(true);
    console.log(formData);
    setFormData(initValues);
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleInputChange}
          />
          {errors.name && <p>{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            // type="email"
            value={formData.email}
            onChange={handleInputChange}
          />
          {errors.email && <p>{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="dept">Department</label>
          <input
            id="dept"
            name="department" //it should match with exact type name
            type="text"
            value={formData.department}
            onChange={handleInputChange}
          />
          {errors.department && <p>{errors.department}</p>}
        </div>
        <div>
          <button>Submit</button>
        </div>
      </form>

      {submitted &&  (
        <div>
          <h3>Name: {formData.name}</h3>
          <h3>Email: {formData.email}</h3>
          <h3>Department: {formData.department}</h3>
        </div>
      )}
    </>
  );
};
