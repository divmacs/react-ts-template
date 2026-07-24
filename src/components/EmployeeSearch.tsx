interface EmployeeSearchProps {
  onSearchNameChange: (name: string) => void;
  onSearchEmailChange: (email: string) => void;
}
export const EmployeeSearch = ({
  onSearchNameChange,
  onSearchEmailChange,
}: EmployeeSearchProps) => {
  return (
    <>
      <span>
        <input
          className="search"
          type="text"
          placeholder="Enter a name"
          onChange={(e) => onSearchNameChange(e.target.value)}
        />
        <input
          className="search"
          type="text"
          placeholder="Enter an email"
          onChange={(e) => onSearchEmailChange(e.target.value)}
        />
      </span>
    </>
  );
};
