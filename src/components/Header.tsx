import { Link } from "react-router-dom";
import { useAuthContext } from "../hooks/useAuthContext";

export const Header = () => {
    const {user} = useAuthContext();
  return (
    <nav>
      <div>
        <Link to={"dashboard"}>Home</Link>
      </div>
      <div>
        <span>Welcome, {user?.uname}</span>
        <Link to={"/logout"}>Logout</Link>
      </div>
    </nav>
  );
};
