
import React from 'react'
import { Link } from 'react-router-dom'

const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="w-96 p-8 bg-white rounded-xl shadow-lg border border-gray-200">

        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
          Login
        </h1>

        <input
          type="email"
          placeholder="Enter your email"
          className="w-full p-3 mb-4 border border-gray-300 rounded-lg outline-none  focus:ring-blue-500"
        />

        <input
          type="password"
          placeholder="Enter your password"
          className="w-full p-3 mb-5 border border-gray-300 rounded-lg outline-none focus:ring-blue-500"
        />

        <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300">
          Submit
        </button>
         <Link to='/register'>
        <button  className="w-full mt-3 bg-gray-200 text-gray-800 py-3 rounded-lg font-semibold hover:bg-gray-300 transition duration-300">
          Register
        </button>
        </Link>

      </div>
    </div>
  )
}

export default Login
