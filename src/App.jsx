import { Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./Components/Dashboard";
import Project from "./Components/Project";
import CommandPalette from "./Components/CommandPalette";
import SearchPage from "./Components/SearchPage";
import ReactCoursePage from "./Components/ReactCoursePage";
import JavaScriptCoursePage from "./Components/JavaScriptCoursePage";
import { TypeScriptCoursePage } from "./Components/TypeScriptCoursePage";


function App() {
  return (
    <>
      <CommandPalette />
      <SearchPage />
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/project" element={<Project />} />
        <Route path="/reactcoursepage" element={<ReactCoursePage />} />
        <Route path="/javaScriptcoursepage" element={<JavaScriptCoursePage />} />
        <Route path="/TypeScriptcoursepage" element={<TypeScriptCoursePage />} />
      </Routes>
    </>
  );
}

export default App;
