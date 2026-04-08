import { useState } from "react"
import { Link, useNavigate} from "react-router-dom"
import { Navigate } from "react-router-dom"
function Login(props){
    const [check,setcheck]=useState(true)
    const [username,setusername]=useState("")
    const [password,setpassword]=useState("")
    const user=props.user
    const navigate=useNavigate()
   
    const inputuser=(evt)=>{
        setusername(evt.target.value)
    }
        const inputpass=(evt)=>{
        setpassword(evt.target.value)
    }
    const checkuser=()=>{
         var checkuser=false
        user.forEach((item)=>{
            if(item.name === username && item.password === password)
                {
                    console.log("logged in ")
                    checkuser=true
                    navigate("/app",{state:{username}})
                }
            })
            if(checkuser === false)
            {
                setcheck(false)
            }
    }
    return(
        <div className="bg-black p-14">
      <div className="bg-[#EFEFEF] p-10 border rounded-md">
        <h1>Hey Hi</h1>
       { check?<p>I help you manage ur activities after Login</p>:<p className="text-red-400">Please signup first</p>}
        <div className="flex gap-4 flex-col my-2">

        <input value={username} onChange={inputuser} type="text"
            placeholder="Username"
            className="w-52 bg-transparent border border-black rounded px-2"
        />
        <input value={password} onChange={inputpass} type="text"
            placeholder="Password"
            className="w-52 bg-transparent border border-black rounded px-2"
        />
        </div>
        <button className="bg-purple-600 border rounded p-1" onClick={checkuser}>Login</button>
        <p>Don't have an account<Link className="underline" to="/signup">Signup</Link> </p>
      </div>
    </div>
    )
}
export default Login