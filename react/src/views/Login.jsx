import { useState } from "react";
import { Link } from "react-router-dom";
import { useStateContext } from "../contexts/ContextProvider";
import axiosClient from "../axios";
export default function Login() {

    const [email,setEmail] = useState('');
    const [password , setPassword] = useState('');
    const[error , setError] = useState({__html: ''});
    const{setCurrentUser,setUserToken}  = useStateContext();


    const onSubmit = (ev) => {
  ev.preventDefault();
  setError({ __html: "" });
  
  axiosClient.post('/login', {
    email,
    password,
  })
  .then(({ data }) => {
    setCurrentUser(data.user);
    setUserToken(data.token);
  })
  .catch((error) => {
    if (error.response) {
      // Check if the error response has 'errors' object (validation errors)
      if (error.response.data.errors) {
        const finalErrors = Object.values(error.response.data.errors).reduce(
          (accum, next) => [...accum, ...next],
          []
        );
        setError({ __html: finalErrors.join("<br>") });
      } 
      // Check if it has 'error' string (custom error from your login)
      else if (error.response.data.error) {
        setError({ __html: error.response.data.error });
      }
      // Fallback for any other error format
      else if (error.response.data.message) {
        setError({ __html: error.response.data.message });
      }
      else {
        setError({ __html: 'Login failed. Please try again.' });
      }
    } else {
      setError({ __html: 'Network error. Please check your connection.' });
    }
    
  });
};
  return (
  
       <>
      <div className="space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="text-center">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900">Sign In</h3>
          <p className="text-xs sm:text-sm text-gray-600 mt-2">
            <Link to="/signup" className="text-purple-600 hover:text-purple-700 font-semibold">
              Create an account
            </Link>
          </p>
        </div>
           {error.__html && (<div className='bg-red-500 text-white rounded py-2 px-3' dangerouslySetInnerHTML={error} /> )}
        {/* Form */}
        <form onSubmit={onSubmit} className="space-y-4 sm:space-y-5">
          {/* Email Field */}
          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">
              Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <input
                type="email"
                name="email"
                 onChange={ev =>{setEmail(ev.target.value)}}
                className="block w-full pl-10 pr-3 py-2.5 sm:py-3 text-sm border border-gray-300 rounded-xl bg-white/50 focus:bg-white focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-200"
                placeholder="you@example.com"
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">
              Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <input
                type="password"
                name="password"
                 onChange={ev =>{setPassword(ev.target.value)}}
                className="block w-full pl-10 pr-10 py-2.5 sm:py-3 text-sm border border-gray-300 rounded-xl bg-white/50 focus:bg-white focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-200"
                placeholder="••••••••"
              />
            </div>
          </div>

    

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-2.5 sm:py-3 rounded-xl text-sm sm:text-base font-semibold hover:from-purple-700 hover:to-indigo-700 transform hover:-translate-y-0.5 transition duration-200 shadow-lg hover:shadow-xl"
          >
            Sign In
          </button>
        </form>
      </div>
    </>
    )
}
  


