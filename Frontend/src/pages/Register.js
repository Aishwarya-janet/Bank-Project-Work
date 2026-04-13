import React, { useEffect, useState } from 'react';
import { FaPiggyBank } from 'react-icons/fa';
import { fetchStatus, registerUser, resetStatus } from '../features/users/usersSlice';
import { useDispatch, useSelector } from 'react-redux';
import Spinner from '../components/Spinner';
import { closeSpinner, openSpinner, showSpinner, spinnerDelay } from '../features/page/pageSlice';
import { useNavigate } from 'react-router-dom';

const Register = () => {

  const enableSpinner = useSelector(showSpinner);
  const delay = useSelector(spinnerDelay);
  const status = useSelector(fetchStatus);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [user, setUser] = useState({
    firstname: '',
    lastname: '',
    username: '',
    tel: '',
    password: '',
    confirmPassword: '',
    gender: '',
    dob: ''
  });

  // ✅ HANDLE INPUT
  const handleInputChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  // ✅ SIGNUP FUNCTION
  const signUp = (e) => {
    e.preventDefault();

    console.log("SIGNUP CLICKED");

    // ✅ SIMPLE VALIDATION (no blocking)
    if (!user.firstname || !user.lastname || !user.username || !user.password) {
      alert("Please fill all required fields");
      return;
    }

    if (user.password !== user.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const payload = {
      firstname: user.firstname,
      lastname: user.lastname,
      username: user.username,
      password: user.password,
      gender: user.gender ? user.gender.toUpperCase() : "MALE",
      tel: user.tel
    };

    console.log("Sending payload:", payload);

    dispatch(openSpinner());
    dispatch(registerUser(payload));
  };

  // ✅ STATUS HANDLING
  useEffect(() => {
    if (status === 'SUCCESS') {
      setTimeout(() => {
        dispatch(closeSpinner());
        dispatch(resetStatus());
        navigate('/successful');
      }, delay);
    }

    if (status === 'FAILED') {
      setTimeout(() => {
        dispatch(closeSpinner());
        dispatch(resetStatus());
        alert("Registration failed");
      }, delay);
    }
  }, [status, dispatch, navigate, delay]);

  return (
    <main className="flex flex-col w-full min-h-screen justify-center items-center bg-gradient-to-r from-gray-300 to-white pb-8">

      {enableSpinner && <Spinner />}

      <section className='flex flex-col p-4 w-full gap-6 items-center sm:w-3/5 xl:w-2/5'>

        <h1 className='text-xl font-bold flex flex-col items-center'>
          <FaPiggyBank size={40} />
          IO-BANK
        </h1>

        {/* FORM */}
        <form onSubmit={signUp} className="flex flex-col w-full gap-3 bg-white p-5 rounded-md">

          <h2 className='font-bold'>Create your account</h2>

          {/* FIRST + LAST */}
          <div className='flex flex-col sm:flex-row gap-3'>
            <input
              name="firstname"
              value={user.firstname}
              onChange={handleInputChange}
              placeholder="Firstname"
              className="border p-2 rounded"
            />
            <input
              name="lastname"
              value={user.lastname}
              onChange={handleInputChange}
              placeholder="Lastname"
              className="border p-2 rounded"
            />
          </div>

          {/* EMAIL */}
          <input
            name="username"
            type="email"
            value={user.username}
            onChange={handleInputChange}
            placeholder="Email"
            className="border p-2 rounded"
          />

          {/* PHONE */}
          <input
            name="tel"
            type="number"
            value={user.tel}
            onChange={handleInputChange}
            placeholder="Phone"
            className="border p-2 rounded"
          />

          {/* GENDER */}
          <select
            name="gender"
            value={user.gender}
            onChange={handleInputChange}
            className="border p-2 rounded"
          >
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>

          {/* DOB */}
          <input
            name="dob"
            type="date"
            value={user.dob}
            onChange={handleInputChange}
            className="border p-2 rounded"
          />

          {/* PASSWORD */}
          <div className='flex flex-col sm:flex-row gap-3'>
            <input
              name="password"
              type="password"
              value={user.password}
              onChange={handleInputChange}
              placeholder="Password"
              className="border p-2 rounded"
            />
            <input
              name="confirmPassword"
              type="password"
              value={user.confirmPassword}
              onChange={handleInputChange}
              placeholder="Confirm Password"
              className="border p-2 rounded"
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="bg-blue-500 p-2 rounded text-white font-bold"
          >
            SIGN UP
          </button>

        </form>

        <p>
          Have an account?
          <a href='/login' className='underline text-blue-500'> Login</a>
        </p>

      </section>
    </main>
  );
};

export default Register;