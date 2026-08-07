import "./Topbar.css";

import { FaBell } from "react-icons/fa";

function Topbar(){

return(

<div className="topbar">

<input

type="text"

placeholder="Search..."

/>

<div className="top-right">

<FaBell/>

<img

src="https://i.pravatar.cc/45"

alt="profile"

/>

</div>

</div>

)

}

export default Topbar;