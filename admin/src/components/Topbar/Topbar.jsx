import {
    Bell,
    Search,
    UserCircle
} from "lucide-react";

import "./Topbar.css";

function Topbar() {

    return (

        <header className="topbar">

            <div className="topbar-left">

                <h2>Dashboard</h2>

                <p>Welcome back, Administrator</p>

            </div>

            <div className="topbar-right">


                <div className="admin-profile">

                    <UserCircle size={42} />

                    <div>

                        <h4>Admin</h4>

                        <span>Administrator</span>

                    </div>

                </div>

            </div>

        </header>

    );

}

export default Topbar;