import { Routes, Route } from "react-router-dom"
import { useState, useEffect } from "react"
// import News from "./News/News"
import Home from "./Home/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Page from "./Page"
import Profile from "./pages/Profile/Profile"
import axios from "axios"


axios.defaults.withCredentials = true;

function App() {

  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/auth/profile");

        setUser(res.data);
      } catch (err) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    }
    fetchUser();
  }, []); // empty dependency arrays will run only once...

  if (loading) {
    return <div>Loading...</div>
  }


  return (
    <>
      <Page user={user} setUser={setUser}/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        {/* <Route path="/groups" element={<><p>ti</p></>}/> */}
        <Route path="/login" element={<Login setUser={setUser}/>}/>
        <Route path="/register" element={<Register setUser={setUser}/>}/>
        <Route path="/profile" element={ <Profile/> }/>
        {/* <Route path="/news" element={<News />}/> */}
      </Routes>
    </>
  )
}

export default App
