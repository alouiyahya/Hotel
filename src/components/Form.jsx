import { useState } from "react"
import "./Form.css"
export default function FullScreenForm() {

const [inputsValues,setinputsValues] = useState({
  name:"",
  username:"",
  email:"",
  password:""
})

function handleSubmit(e){
  e.preventDefault()
  console.log(inputsValues)
}

return (
<div className="form-container">

<form onSubmit={handleSubmit} className="form-card">
<h1>Safari Hotel</h1>
<h2>Create Account And Join Our Luxery Community</h2>

<label>Name</label>
<input
type="text"
value={inputsValues.name}
onChange={(e)=>setinputsValues({...inputsValues,name:e.target.value})}
/>

<label>Username</label>
<input
type="text"
value={inputsValues.username}
onChange={(e)=>setinputsValues({...inputsValues,username:e.target.value})}
/>

<label>Email</label>
<input
type="email"
value={inputsValues.email}
onChange={(e)=>setinputsValues({...inputsValues,email:e.target.value})}
/>

<label>Password</label>
<input
type="password"
value={inputsValues.password}
onChange={(e)=>setinputsValues({...inputsValues,password:e.target.value})}
/>

<button type="submit">Sign Up</button>

</form>

</div>
)
}