import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Navigate } from "react-router-dom"
function Signup(props){
    const navigate=useNavigate()
    const user=props.user
    const setuser=props.setuser
    const [usernam,setusernam]=useState("")
    const [passw,setpassw]=useState("")
    const [passw2,setpassw2]=useState("")
    const [val,setval]=useState(true)
        function inputname(evt){
            setusernam(evt.target.value)
        }
          function inputpass1(evt){
            setpassw(evt.target.value)
        }
          function inputpass2(evt){
            setpassw2(evt.target.value)
        }
        function adduser(){
            if(passw===passw2)
            {
                setuser([...user,{name:usernam,password:passw}])
                setusernam("")
                setpassw("")
                setpassw2("")
                setval(true)
                navigate("/")
            }
            else
            {
                setval(false)
            }
        }
    return(
        <div className="bg-black p-14">
      <div className="bg-[#EFEFEF] p-10 border rounded-md">
        <h1>Hey Hi</h1>
        {val?<p>Please Signup to login</p>:<p className="text-red-500">Enter your password again</p>}
        <div className="flex gap-4 flex-col my-2">
        <input type="text"
            value={usernam} onChange={inputname}
            placeholder="Username"
            className=" w-52 bg-transparent border border-black rounded px-2"
        />
        <input type="text"
            value={passw} onChange={inputpass1}

            placeholder="Password"
            className=" w-52 bg-transparent border border-black rounded px-2"
        />
        <input type="text"
            value={passw2} onChange={inputpass2}
            placeholder=" Confirm Password"
            className=" w-52 bg-transparent border border-black rounded px-2"
        />
        </div>
        <button onClick={adduser} className="bg-yellow-300 border rounded p-1">Signup</button>
        <p>Don't have an account?<Link className="underline" to="/">Login</Link> </p>
      </div>
    </div>
    )
}
export default Signup