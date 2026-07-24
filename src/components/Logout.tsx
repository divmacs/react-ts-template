import { Link } from "react-router-dom";

export const Logout = () => {
  return (
    <div>
      <h1>There is no active session. Please login <Link to={"/"}>here</Link></h1>
    </div>
  );
};
