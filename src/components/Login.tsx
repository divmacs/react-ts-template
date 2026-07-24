import { useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../hooks/useAuthContext";

export interface LoginData {
  uname: string;
  password: string;
}

export const LoginUser = () => {
  const [loginData, setLoginData] = useState<LoginData>({
    uname: "",
    password: "",
  });
  const {login} = useAuthContext();
  const navigate = useNavigate();

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    setLoginData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogin = (e: FormEvent<HTMLFormElement>) : void => {
    e.preventDefault();
    console.log(loginData);
    if(loginData.uname.trim() != "" && loginData.password.trim() != ""){
      login(loginData);
      navigate("/dashboard");
    }
  }
  return (
    <>
      <form onSubmit={handleLogin}>
        <div>
          <label htmlFor="uname">Username</label>
          <input
            type="text"
            value={loginData.uname}
            name="uname"
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label htmlFor="pwd">Password</label>
          <input
            type="password"
            value={loginData.password}
            name="password"
            onChange={handleInputChange}
          />
        </div>
        <div>
          <button>Submit</button>
        </div>
      </form>
    </>
  );
};
