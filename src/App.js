import Card from "./Components/Card"
import Todolist from "./Components/Todolist";
import { useLocation } from "react-router-dom";
function App() {
  const data=useLocation()
  return (
    <div className="bg-black p-14">
      <div className="bg-[#EFEFEF] p-10 border rounded-md">
        <div>
            <h1 className="text-3xl font-medium">Hello {data.state.username}</h1>
            <p>I help you manage ur activities :)</p>
        </div>
        <div className="flex justify-between gap-7 my-5 flex-wrap ">
          <Card  background={"#8272DA"} title={"23"} subtitle={"Chennai"}></Card>
          <Card  background={"#FC6662"} title={"05 April"} subtitle={"Chennai"}></Card>
          <Card  background={"#FCA301"} title={"Built Using"} subtitle={"React"}></Card>
        </div>
        <Todolist></Todolist>
      </div>
    </div>
  );
}

export default App;
