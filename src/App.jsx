import React, {useState} from "react"
import './App.css'
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Navbar from "./components/navbar.jsx"
import Sidebar from "./components/sidebar.jsx"
import Dashboard from "./pages/dashboard.jsx"
import PerformancePrediction from "./pages/performance-prediction.jsx"
import ExplorePage from "./pages/explore.jsx"
import AchievementPage from "./pages/achievements.jsx"
import AIChatInterface from "./pages/ai-interface.jsx"
import Skill from "./pages/skill_gap.jsx"
import SettingsProfile from "./pages/setting.jsx"
import Home from "./pages/home.jsx"
import AssignmentSubmission from "./pages/assignment.jsx"

function App() {
  const [count, setCount] = useState(0);

  const [sidebarShrink, setSidebarShrink] = useState(false);

  const handleSidebarToggle = () => {
    setSidebarShrink(!sidebarShrink);
  };

  const mode = "light"; // start with light mode
  const toggleMode = () => console.log("Toggle clicked");
  const paletteMode = "default";

  return (

    <Router>
      <>
      <Navbar
        title="AI Learning"
        aboutTxt="About us"
        mode={mode}
        toggleMode={toggleMode}
        paletteMode={paletteMode}
        shrink={sidebarShrink}
      />
      <Sidebar onToggle={handleSidebarToggle} shrink={sidebarShrink}/>
      
      <div 
          // className={`container ${sidebarShrink ? "container-shrink" : ""}`}
          style={{ transition: "all 0.3s ease" }}>
        <Routes>
          <Route path="/" element={<Home shrink={sidebarShrink}/>}/>
          <Route path="/dashboard" element={<Dashboard shrink={sidebarShrink}/>}/>
          <Route path="/performance" element={<PerformancePrediction shrink={sidebarShrink}/>}/>
          <Route path="/explore" element={<ExplorePage shrink={sidebarShrink}/>}/>
          <Route path="/achievements" element={<AchievementPage shrink={sidebarShrink}/>}/>
          <Route path="/ai-assistant" element={<AIChatInterface shrink={sidebarShrink}/>}/>
          <Route path="/skill-gap" element={<Skill shrink={sidebarShrink}/>}/>
          <Route path="/settings" element={<SettingsProfile shrink={sidebarShrink}/>}/>         
          <Route path="/assignment" element={<AssignmentSubmission shrink={sidebarShrink}/>}/>
        </Routes>
      </div>
      
    </>
    </Router>
  )
}

export default App
