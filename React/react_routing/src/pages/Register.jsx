import { useState } from "react";

const Register = () => {
  const [loginData, setLoginData] = useState({
    userName: "",
    fullName: "",
    password: "",
    phone: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Register Successfull", loginData);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setLoginData((previous) => ({ ...previous, [name]: value }));
  };

  return (
    <>
      <div className="h-[90vh] flex justify-center  items-center ">
        <div className="w-md h-max p-4 rounded border shadow-2xl bg-blue-100 border-gray-300">
          <h1 className="text-center text-2xl font-bold uppercase text-blue-600">Register</h1>

          <form onSubmit={handleSubmit} className="grid gap-3 mt-10">
            <input
              type="text"
              name="userName"
              value={loginData.userName}
              placeholder="Enter your UserName"
              className="border border-gray-300 p-2 rounded bg-white"
              onChange={handleChange}
            />
            <input
              type="text"
              name="fullName"
              value={loginData.fullName}
              placeholder="Enter your FullName"
              className="border border-gray-300 p-2 rounded bg-white"
              onChange={handleChange}
            />
            <input
              type="password"
              name="password"
              value={loginData.password}
              placeholder="Your Password"
              className="border border-gray-300 p-2 rounded bg-white"
              onChange={handleChange}
            />
            <input
              type="number"
              name="phone"
              value={loginData.phone}
              placeholder="Enter your Phone"
              className="border border-gray-300 p-2 rounded bg-white"
              onChange={handleChange}
            />
            <button
              type="submit"
              className="w-full border rounded py-2 px-5 bg-blue-600 hover:bg-blue-800 text-white"
            >
              Register
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Register;
