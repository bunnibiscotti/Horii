import { Routes, Route } from "react-router-dom"
import News from "./News/News"
import Home from "./Home/Home"
import Page from "./Page"

function App() {

  return (
    <>
      <Page />
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/groups" element={<><p>ti</p></>}/>
        <Route path="/news" element={<News />}/>
      </Routes>
    </>
  )
}

export default App
