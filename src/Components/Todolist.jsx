import { useState } from "react"
function Todolist(){
    const [activity,setactivity]=useState("")
    const [actarr,setactarr]=useState([{id:1,activity:"wakeup at 4am"}])
    const [check,setcheck]=useState(true)
    function handlechange(evt){
        setactivity(evt.target.value)
    }
    function btnclick(){
        setactarr([...actarr,{id:actarr.length+1,activity:activity}])
        setcheck(false)
        setactivity("")
    }
    function deletelist(itemdel){
        let temparr=actarr.filter(function(item){
            if(item.id===itemdel)
            {
                return false
            }
            else
                return true
        })
        setactarr(temparr)
        if(actarr.length===1)
            setcheck(true)
    }
    return(
        <div>
            <div className="flex gap-7 flex-wrap ">
            <div className="flex flex-col gap-5">
                <h1 className="font-medium text-2xl">Manage Activities</h1>
                <div>
                <input value={activity} onChange={handlechange} placeholder="Next Activity?" type="text" className="bg-transparent border border-black" />
                <button onClick={btnclick} className="bg-black px-1 text-white">Add</button>
                </div>
            </div>
            <div className="bg-[#BEB4EB] px-5 py-5 rounded flex-grow">
                <h1 className="font-medium">Today's Activity</h1>
                <div>
                    {
                check?<p>You haven't added any activity yet</p>:<div>
                    {
                        actarr.map(function(item,index){
                           return(<div key={index} className="flex justify-between align-top"> <p>{index+1}.{item.activity}</p>
                           <button onClick={()=>deletelist(item.id)} className="text-red-500">Delete</button>
                           </div>
                           )
                        })
                    }
                </div>
                    }           
                </div>
            </div>
            </div>
        </div>
    )
}
export default Todolist