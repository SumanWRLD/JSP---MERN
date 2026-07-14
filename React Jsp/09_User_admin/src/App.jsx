import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import Navbar from './Component/Navbar'
import { useState } from 'react';
import Home from './Component/Home';
import Dashbord from './Component/Dashbord';
import Profile from './Component/Profile';
import Card from './Component/Card';


const App = () => {

  const users = [
  {
    id: 101,
    name: "Suman",
    age: 22,
    job_profile: "Frontend Developer",
    img: "https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 102,
    name: "Aman",
    age: 24,
    job_profile: "Backend Developer",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 103,
    name: "Ritik",
    age: 23,
    job_profile: "UI Designer",
    img: "https://images.unsplash.com/photo-1639149888905-fb39731f2e6c?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 104,
    name: "Khusi",
    age: 21,
    job_profile: "Data Analyst",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 105,
    name: "Sabarni",
    age: 25,
    job_profile: "Software Engineer",
    img: "https://images.unsplash.com/photo-1605993439219-9d09d2020fa5?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 106,
    name: "Karan",
    age: 26,
    job_profile: "DevOps Engineer",
    img: "https://images.unsplash.com/photo-1676445708961-adf92f887170?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 107,
    name: "Siva",
    age: 22,
    job_profile: "UI/UX Designer",
    img: "https://plus.unsplash.com/premium_photo-1731334985721-5453195ebe56?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 108,
    name: "Satya",
    age: 27,
    job_profile: "Full Stack Developer",
    img: "https://images.unsplash.com/photo-1722322426803-101270837197?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  }
];

const [userList,setUserList] = useState(users) ;

  return (
    <>
      <Navbar totalUsers={userList.length} />
      <Home>
        <Dashbord>
          <Profile>
            {userList.map((user) => (
                <Card key={user.id} user={user} />
            ))}
          </Profile>
        </Dashbord>
      </Home>
    </>
  );
}

export default App ;