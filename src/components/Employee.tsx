import { useState } from "react";
import { EmployeeInput } from "./EmployeeInput";

export const Employee : React.FC = () => {
    const [name, setName] = useState<string>('');
    const [location, setLocation] = useState<string>('');
    return(
        <>
            <h3>Name: {name}</h3>
            <h3>Location: {location}</h3>
            <EmployeeInput onNameChange={setName} onLocationChange={setLocation}/>
        </>
    )
}