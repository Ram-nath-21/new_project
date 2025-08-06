// import React from 'react';
// import { useState } from 'react';
// import { Link } from "react-router-dom";
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// const Login = () => {
//     const [email, setEmail] = useState();
//     const [password, setPassword] = useState();
//     const navigate = useNavigate();

//     const handleSubmit = (event) => {
//         event.preventDefault();
        
//         axios.post( 'http://localhost:3001/login', {email, password})
//         .then(result => {
//             console.log(result);
//             if(result.data === "Success"){
//                 console.log("Login Success");
//                 alert('Login successful!')
//                 navigate('/home');
//             }
//             else{
//                 alert('Incorrect password! Please try again.');
//             }
//         })
//         .catch(err => console.log(err));
//     }


//     return (
//         <div>
//             <div className="flex items-center flex-col justify-content-center align-items-center text-center vh-100" style= {{backgroundImage : "linear-gradient(#00d5ff,#0095ff,rgba(93,0,255,.555))",height :"108vh"}}>
//                 <div className="w-max max-w-md bg-white p-3 rounded" style={{width : '40%'}}>
//                     <h2 className='mb-3 text-primary'>Login</h2>
//                     <form onSubmit={handleSubmit}>
//                         <div className="mb-3 text-start">
//                             <label htmlFor="email" className="block mb-1 text-sm text-gray-600">
//                                 <strong>Email Id</strong>
//                             </label>
//                             <input 
//                                 type="email" 
//                                 placeholder="Enter Email"
//                                 className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring focus:border-blue-500" 
//                                 id="email" 
//                                 onChange={(event) => setEmail(event.target.value)}
//                                 required
//                             /> 
//                         </div>
//                         <div className="mb-3 text-start">
//                             <label htmlFor="password" className="block mb-1 text-sm text-gray-600">
//                                 <strong>Password</strong>
//                             </label>
//                             <input 
//                                 type="password" 
//                                 placeholder="Enter Password"
//                                 className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring focus:border-blue-500" 
//                                 id="password" 
//                                 onChange={(event) => setPassword(event.target.value)}
//                                 required
//                             />
//                         </div>
//                         <button type="submit" className="w-full px-4 py-2 font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700">Login</button>
//                     </form>
//                     {/* TO add ' appostopee */}
//                     <p className='container my-2'>Don&apos;t have an account?</p>
//                     <Link to='/register' className="w-full px-4 py-2 font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700">Register</Link>
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default Login