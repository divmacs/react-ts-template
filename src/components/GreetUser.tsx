import React, { useState, type ChangeEvent } from "react";

const GreetUser: React.FC = () => {
  const [username, setUsername] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setUsername(e.target.value);
  }
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    setMessage(`Hi ${username}`);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={username}
          onChange={handleChange}
        />
        <button>Greet</button>
        <p>{message}</p>
      </form>
    </div>
  );
};

export default GreetUser;
