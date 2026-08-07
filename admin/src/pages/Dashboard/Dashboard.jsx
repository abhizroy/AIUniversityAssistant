import {
    Users,
    BookOpen,
    ClipboardList,
    CalendarCheck,
    Bot,
    TrendingUp
} from "lucide-react";

import "./Dashboard.css";

function Dashboard(){

    const stats=[

        {
            title:"Students",
            value:"1,248",
            icon:<Users size={28}/>
        },

        {
            title:"Courses",
            value:"38",
            icon:<BookOpen size={28}/>
        },

        {
            title:"Assignments",
            value:"142",
            icon:<ClipboardList size={28}/>
        },

        {
            title:"Attendance",
            value:"92%",
            icon:<CalendarCheck size={28}/>
        }

    ];

    return(

        <div className="dashboard">

            <div className="dashboard-header">

                <div>

                    <h1>Dashboard</h1>

                    <p>
                        Welcome back! Here's what's happening today.
                    </p>

                </div>

            </div>

            <div className="stats-grid">

                {

                    stats.map((item,index)=>(

                        <div
                            key={index}
                            className="stat-card"
                        >

                            <div className="stat-icon">

                                {item.icon}

                            </div>

                            <div>

                                <h2>

                                    {item.value}

                                </h2>

                                <p>

                                    {item.title}

                                </p>

                            </div>

                        </div>

                    ))

                }

            </div>

            <div className="dashboard-grid">

                <div className="card">

                    <h3>

                        Recent Activities

                    </h3>

                    <ul>

                        <li>New student registered</li>

                        <li>Assignment uploaded</li>

                        <li>Attendance updated</li>

                        <li>AI Notes generated</li>

                        <li>Course added</li>

                    </ul>

                </div>

                <div className="card">

                    <h3>

                        AI Statistics

                    </h3>

                    <div className="ai-box">

                        <Bot size={50}/>

                        <h2>2,458</h2>

                        <p>AI Requests Today</p>

                    </div>

                </div>

                <div className="card">

                    <h3>

                        University Growth

                    </h3>

                    <div className="growth-box">

                        <TrendingUp size={45}/>

                        <h2>

                            +18%

                        </h2>

                        <p>

                            Student Growth

                        </p>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;