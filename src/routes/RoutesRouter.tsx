import { Route, Routes, useLocation } from "react-router";
import { useEffect, useState } from "react";
import Home from "../pages/Home";
import NotFound from "../pages/NotFound";
import CV from "../pages/CV";
import Projects from "../pages/Projects";
import Nav from "../components/Nav";
import Timeline from "../pages/Timeline";
import Loading from "../components/Loading";
import About from "../pages/About";

export default function RoutesRouter() {
  const location = useLocation();
  const [locationArray] = useState([
    { path: "/", name: "Home", element: <Home></Home> },
    { path: "/cv", name: "Curriculum Vitae", element: <CV></CV> },
    { path: "/projects", name: "Projects", element: <Projects></Projects> },
    { path: "/timeline", name: "Timeline", element: <Timeline></Timeline> },
    { path: "/about", name: "About", element: <About></About> },
    { path: "*", name: "Not Found", element: <NotFound></NotFound> },
  ]);
  useEffect(() => {
    for (let i = 0; i < locationArray.length; i++) {
      const element = locationArray[i];
      if (location.pathname === element.path) {
        document.title = element.name;
        return;
      }
    }
    document.title = "Not Found";
  }, [location, locationArray]);
  return (
    <div id="top">
      <Nav></Nav>
      {/*<Loading></Loading>*/}
      <Routes>
        {locationArray.map((element) => (
          <Route
            key={element.path}
            path={element.path}
            element={element.element}
          />
        ))}
      </Routes>
    </div>
  );
}
