import React from "react";
import {
  MdDashboard,
  MdCalendarToday,
  MdLibraryBooks,
  MdSchool,
  MdAssignment,
  MdMessage,
  MdSettings,
  MdExitToApp,
  MdHelp,
} from "react-icons/md";

export default function Dashboard() {
  const sidebarItems = [
    { Text: "Dashboard", icon: <MdDashboard size={20} color="blue"/> },
    { text: "Calendar", icon: <MdCalendarToday size={20} color="blue"/> },
    { text: "Library", icon: <MdLibraryBooks size={20} color="blue"/> },
    { text: "Classroom", icon: <MdSchool size={20} color="blue"/> },
    { text: "Courses", icon: <MdSchool size={20} color="blue" /> },
    { text: "Assignments", icon: <MdAssignment size={20}color="blue" /> },
    { text: "Attendance", icon: <MdSchool size={20}color="blue" /> },
    { text: "Messages", icon: <MdMessage size={20} color="blue"/> },
    { text: "Help", icon: <MdHelp size={20}color="blue" /> },
    { text: "Settings", icon: <MdSettings size={20}color="blue" /> },
    { text: "Logout", icon: <MdExitToApp size={20} color="blue"/> },
  ];

  return (
    
    <div className="flex min-h-screen">
      
      <aside className="w-60 bg-gray-600 text-white flex flex-col">
        <div className="h-16 flex items-center justify-center font-bold text-lg border-b border-gray-700">
             <div className="flex items-center space-x-2">
                    <img 
                        src='https://cdn-icons-png.flaticon.com/128/5404/5404967.png' 
                        className='h-12 w-auto' 
                        alt='E Learn Logo' 
                    />
                    <span className="text-xl font-bold">
                        <span className="text-red-500">E</span>    Learn
                    </span>
                </div>
         
        </div>
        <nav className="flex-1 overflow-y-auto">
          <ul>
            {sidebarItems.map((item, index) => (
              <li key={index} className="hover:bg-gray-700">
                <button className="flex items-center gap-3 px-4 py-3 w-full text-left">
                  {item.icon}
                  <span>{item.text}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

     
      <main className="flex-1 p-6 bg-gray-100">
        
        <header className="flex items-center justify-between bg-white p-4 rounded-lg shadow mb-6">
          <h1 className="text-xl font-bold">Course</h1>
          <img
            src="https://via.placeholder.com/40"
            alt="Student"
            className="w-10 h-10 rounded-full"
          />
        </header>

        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          <div className="md:col-span-2 space-y-4">
             
            <div className="bg-white p-35 rounded-lg shadow">
                 <h1>  <b>Matter</b></h1>
                 <p>College life is a transformative phase that bridges the gap between adolescence and adulthood. It is a time filled with learning, growth, and unforgettable experiences. Beyond academics, college offers opportunities to develop life skills, build lifelong friendships, and explore new interests. Participating in extracurricular activities, cultural e...</p>
              
            </div>

            {["What is Matter?", "React Learning", "Phase Changes","seperate","physical and chemica changes"].map(
              (title, i) => (
                <div
                  key={i}
                  className="bg-white p-4 rounded-lg shadow flex items-center justify-between"
                >
                  <div>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="text-sm text-gray-600">
                      Some description about {title}.
                    </p>
                  </div>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                    Download
                  </button>
                </div>
              )
            )}
          </div>

         
          <div className="space-y-15">
            <div className="bg-white p-10 rounded-lg shadow">
              <h2 className="text-lg font-semibold">Assignments</h2>
              <p>Daily Task - React JS (10:15 AM)</p>
              <p>Daily Task - Node JS (3:00 PM)</p>
            </div>

            <div className="bg-white p-4 rounded-lg shadow">
              <h2 className="text-lg font-semibold">Course Progress</h2>
              <p>React JS - Completed</p>
              <p>JavaScript - Completed</p>
              <p>TypeScript - In Progress</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
