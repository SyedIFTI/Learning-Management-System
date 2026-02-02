import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../Components/Navbar";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import axios from "axios";
import { auth } from "../../context/AuthContext";

const TeacherLogin = () => {
    const {login} = auth()
    const navigate = useNavigate()
  const loginSchema = z.object({
    email: z.string().email("Invalid email").nonempty("Email is required"),
    password: z.string().min(6, "Password must be at least 6 characters"),
  });
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(loginSchema) });

  const handleteacherLogin = async (data) => {
    try {
     await login(data)
        console.log("Login Successfuly");
        navigate("/dashboard/teacher/");
    } catch (error) {
      console.log(error?.response?.data.message);
    }
  };
  return ( 
    <>
      <div className="w-full h-full">
        <header>
          <Navbar />
        </header>
        <div className="w-full h-screen flex gap-2 justify-center items-center">
          <div className="w-1/2 h-full   flex justify-center items-center ">
            <img src="/images/loginimage.jpg" alt="" />
          </div>
          <div className="loginformdiv w-1/2 h-full   p-10 flex flex-col justify-center items-center">
            <form onSubmit={handleSubmit(handleteacherLogin)}>
              <h1 className="text-4xl font-medium w-80">
                LogIn To Continue Your Teaching Journey
              </h1>
              <div className="mt-4">
                <label className="text-xl font-semibold ">Email</label>
                <br></br>
                <input
                  {...register("email")}
                  type="email"
                  className="outline  p-1 rounded-md mt-1 w-full"
                  placeholder="Enter your email"
                />
                {errors.email && <p className="text-red-500">{errors.email.message}</p>}
              </div>
              <div className="mt-4">
                <label className="text-xl font-semibold">Password</label>
                <br></br>
                <input
                  {...register("password")}
                  type="password"
                  className="outline  p-1 rounded-md mt-1  w-full"
                  placeholder="Enter your password"
                />
              </div>
              {errors.password && <p className="text-red-500">{errors.password.message}</p>}
              <button
                disabled={isSubmitting}
                type="submit"
                className="p-2 w-full bg-orange-400 mt-3 rounded-md"
              >
                {isSubmitting ? "Submitting" : "Log In"}
              </button>
            </form>
            <div className=" mt-2 flex gap-1 items-center text-medium">
              <p>Don't have any account?</p>
              <Link
                to={"/instructor-signup"}
                className="text-medium cursor-pointer text-orange-400 font-medium underline"
              >
                SignUp
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TeacherLogin;
