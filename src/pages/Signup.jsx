import { useState } from "react";
import { Link } from "react-router-dom";

export default function Signup() {

  const [formData, setFormData] = useState({
    firstName:"",
    lastName:"",
    email:"",
    phone:"",
    gender:"",
    password:"",
    confirmPassword:""
  })

  const [error,setError] = useState("")

  const handleChange = (e)=>{
    setFormData({...formData,[e.target.name]:e.target.value})
  }

  const handleSubmit = (e)=>{
    e.preventDefault()

    const passwordRegex =
    /^(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{8,}$/

    if(!passwordRegex.test(formData.password)){
      setError("Password must be at least 8 characters and include a number and symbol")
      return
    }

    if(formData.password !== formData.confirmPassword){
      setError("Passwords do not match")
      return
    }

    setError("")

    console.log("Signup payload:",formData)
  }

  return (
<div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black flex flex-col items-center justify-center px-4 py-10">

<div className="text-center mb-8">

<h1 className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 bg-clip-text text-transparent tracking-tight">
Great Valley
</h1>

<p className="mt-4 text-lg text-gray-300 font-medium">
Create Account
</p>

<p className="text-sm text-gray-500">
It takes less than a minute
</p>

</div>

<form onSubmit={handleSubmit} className="w-full max-w-3xl grid gap-6 sm:grid-cols-2">

<InputField label="First Name" name="firstName" value={formData.firstName} onChange={handleChange}/>
<InputField label="Last Name" name="lastName" value={formData.lastName} onChange={handleChange}/>

<InputField label="Email Address" type="email" name="email" value={formData.email} onChange={handleChange}/>
<InputField label="Phone Number" type="tel" name="phone" value={formData.phone} onChange={handleChange}/>

<div>
<label className="text-sm text-gray-400">Gender</label>

<select
name="gender"
value={formData.gender}
onChange={handleChange}
className="mt-2 w-full rounded-xl border border-gray-700 bg-gray-950 px-4 py-3 text-white focus:border-purple-500 focus:outline-none"
>

<option value="">Select gender</option>
<option>Male</option>
<option>Female</option>
<option>Other</option>

</select>
</div>

<div></div>

<InputField label="Password" type="password" name="password" value={formData.password} onChange={handleChange}/>
<InputField label="Confirm Password" type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange}/>

{error && (
<p className="text-red-400 text-sm sm:col-span-2">
{error}
</p>
)}

<div className="sm:col-span-2">
<button className="w-full rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 py-3 font-semibold text-white">
Create Account
</button>
</div>

</form>

<div className="mt-6 text-center text-gray-400 text-sm">
Already have an account?{" "}
<Link to="/login" className="text-blue-400 hover:underline">
Sign in
</Link>
</div>

</div>
)
}

function InputField({label,name,value,onChange,type="text"}){

return(
<div>

<label className="text-sm text-gray-400">
{label}
</label>

<input
type={type}
name={name}
value={value}
onChange={onChange}
className="mt-2 w-full rounded-xl border border-gray-700 bg-gray-950 px-4 py-3 text-white focus:border-purple-500 focus:outline-none"
/>

</div>
)

}