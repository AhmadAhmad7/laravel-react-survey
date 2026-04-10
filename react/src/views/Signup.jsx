import { useState } from 'react';
import { Link } from 'react-router-dom';
import axiosClient from '../axios.js'
import { useStateContext } from '../contexts/ContextProvider.jsx';
export default function Signup() {

  const [fullName , setFullName] = useState('');
  const [email,setEmail] = useState('');
  const [password , setPassword] = useState('');
  const [password_confirmation , setPasswordConfirmation] = useState('');
  const[error , setError] = useState({__html: ''});
  const{setCurrentUser,setUserToken}  = useStateContext();


  const onSubmit =(ev)=>{
    ev.preventDefault();
    setError({__html:""});
      axiosClient.post('/signup',{
        name:fullName,
        email,
        password,
        password_confirmation : password_confirmation
      })
      .then(({data}) =>{
        setCurrentUser(data.user);
        setUserToken(data.token)
        
      })
      .catch((error)=>{
       if(error.response){
           const finalErrors =  Object.values(error.response.data.errors).reduce((accum , next)=>
            [...accum,...next],[])
           setError({__html:finalErrors.join('<br>')})
        }
       
      })
    
    
  }
  return (
     <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h3 className="text-2xl font-bold text-gray-900">Create Account</h3>
        <p className="text-sm text-gray-600 mt-2">
          Already have an account?{' '}
          <Link to="/login" className="text-purple-600 hover:text-purple-700 font-semibold">
            Sign in
          </Link>
        </p>
      </div>

      {/* Error */}
      {error.__html && (<div className='bg-red-500 text-white rounded py-2 px-3' dangerouslySetInnerHTML={error} /> )}
      {/* Form */}
      <form onSubmit={onSubmit} className="space-y-4">
        {/* Name Field */}
       
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Full Name
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <input
              type="text"
              name="name"
              onChange={ev =>{setFullName(ev.target.value)}}
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl bg-white/50 focus:bg-white focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-200"
              placeholder="Full Name"
              required
            />
          </div>
        </div>

        {/* Email Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <input
              type="email"
              name="email"
               onChange={ev =>{setEmail(ev.target.value)}}
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl bg-white/50 focus:bg-white focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-200"
              placeholder="Your Email"
              required
            />
          </div>
        </div>

        {/* Password Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <input
              type="password"
              name='password'
               onChange={ev =>{setPassword(ev.target.value)}}
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl bg-white/50 focus:bg-white focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-200"
              placeholder="••••••••"
              required
            />
          </div>
          
        </div>

        {/* Confirm Password Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Confirm Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <input
              type="password"
              name='password_confirmation'
               onChange={ev =>{setPasswordConfirmation(ev.target.value)}}
              className="block w-full pl-8 pr-3 py-3 border border-gray-300 rounded-xl bg-white/50 focus:bg-white focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-200"
              placeholder="••••••••"
              required
            />
          </div>
        </div>

      
        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-indigo-700 transform hover:-translate-y-0.5 transition duration-200 shadow-lg hover:shadow-xl"
        >
          Create Account
        </button>
      </form>

     

     
    </div>
  )
}
