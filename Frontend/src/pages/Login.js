import React, { useEffect, useState } from 'react'
import { FaChevronRight, FaPiggyBank } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { authenticateUser, fetchStatus, resetStatus } from '../features/users/usersSlice';
import Spinner from '../components/Spinner';
import { closeSpinner, openSpinner, showSpinner } from '../features/page/pageSlice';
import { useNavigate } from 'react-router-dom';

const Login = () => {

  const status = useSelector(fetchStatus);
  const enableSpinner = useSelector(showSpinner);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [user, setUser] = useState({
    username: '',
    password: '',
  });

  // ✅ FIXED INPUT HANDLER
  const handleInputChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  // ✅ ENABLE BUTTON
  const enableButton = user.username && user.password;

  // ✅ LOGIN FUNCTION
  const login = (e) => {
    e.preventDefault();

    console.log("LOGIN CLICKED", user);

    dispatch(openSpinner());
    dispatch(authenticateUser(user));
  };

  const disabledStyle = !enableButton
    ? 'bg-blue-300'
    : 'bg-blue-500 hover:bg-opacity-90';

  // ✅ STATUS HANDLING
  useEffect(() => {
    if (status === 'SUCCESS') {
      setTimeout(() => {
        dispatch(closeSpinner());
        dispatch(resetStatus());
        navigate('/dashboard');
      }, 1000);
    }

    if (status === 'FAILED') {
      setTimeout(() => {
        dispatch(closeSpinner());
        dispatch(resetStatus());
        alert("Login Failed ❌");
      }, 1000);
    }
  }, [dispatch, status, navigate]);

  return (
    <main className="flex flex-col w-full h-screen justify-center items-center bg-gradient-to-r from-gray-300 to-white">

      {enableSpinner && <Spinner />}

      <section className='flex flex-col p-4 w-full gap-6 items-center sm:w-3/5 xl:w-2/5'>

        <h1 className='text-xl font-bold flex flex-col items-center'>
          <FaPiggyBank size={40} />
          IO-BANK
        </h1>

        {/* ✅ FORM FIXED */}
        <form onSubmit={login} className="flex flex-col w-full gap-4 bg-white p-5 rounded-md">

          <h2 className="font-bold">Login to your account</h2>

          {/* EMAIL */}
          <input
            name="username"
            type="email"
            placeholder="Enter Your Email"
            value={user.username}
            onChange={handleInputChange}
            className="border p-2 rounded"
          />

          {/* PASSWORD */}
          <input
            name="password"
            type="password"
            placeholder="Enter Your Password"
            value={user.password}
            onChange={handleInputChange}
            className="border p-2 rounded"
          />

          <a className='underline text-blue-500 flex items-center' href='/'>
            Forgot Password <FaChevronRight />
          </a>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={!enableButton}
            className={`${disabledStyle} p-2 rounded text-white font-bold`}
          >
            LOGIN
          </button>

        </form>

        <p>
          Don't have an account?
          <a href='/signup' className='underline text-blue-500'> Create One</a>
        </p>

      </section>
    </main>
  );
};

export default Login;