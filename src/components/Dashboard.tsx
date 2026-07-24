import { useAuthContext } from "../hooks/useAuthContext";
import { EmployeeList } from "./EmployeeList"

export const Dashboard = () => {
    const {user} = useAuthContext();
    return(
        <>  
            {user && (<h3>Welcome {user?.uname}</h3>)}
            <EmployeeList />
        </>
    )
}