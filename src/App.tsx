import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import "./App.css";
import { LoginUser } from "./components/Login";
import { Dashboard } from "./components/Dashboard";
import { Logout } from "./components/Logout";
import { useAuthContext } from "./hooks/useAuthContext";

function App() {
  const { user, logout } = useAuthContext();
  return (
    <>
      <BrowserRouter>
        <nav>
          {user?.uname && 
            (<div className="header">
              <div>
                <Link to={"dashboard"}>Home</Link>
              </div>
              <div>
                <span>Welcome, {user?.uname}</span>
                {' '}
                <Link to={"/logout"} onClick={logout}>
                  Logout
                </Link>
              </div>
            </div>
          )}
        </nav>
        <Routes>
          <Route path="/" Component={LoginUser} />
          <Route path="/dashboard" Component={Dashboard} />
          <Route path="/logout" Component={Logout}/>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
