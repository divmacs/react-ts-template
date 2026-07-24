interface EmployeeInputProps {
  onNameChange: (name: string) => void;
  onLocationChange: (location: string) => void;
}

export const EmployeeInput: React.FC<EmployeeInputProps> = ({
  onNameChange,
  onLocationChange,
}) => {
  // const [name, setName] = useState<string>('');
  return (
    <>
        <div>
            <label htmlFor="name">Employee Name</label>
            <input id="name" type="text" onChange={(e) => onNameChange(e.target.value)} />
        </div>
        <div>
            <label htmlFor="location">Location</label>
            <input id="location" type="text" onChange={(e) => onLocationChange(e.target.value)} />
        </div>
    </>
  );
};
