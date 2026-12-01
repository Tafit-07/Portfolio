import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router";
import { LangContext } from "../App";

export default function Nav() {
  const language = useContext(LangContext);
  const english = language.is === "en";
  const navElements = [
    { name: `${english ? "home" : "home"}`, to: "/" },
    { name: `${english ? "projects" : "projecten"}`, to: "/projects" },
    { name: `${english ? "timeline" : "tijdlijn"}`, to: "/timeline" },
    { name: `${english ? "cv" : "cv"}`, to: "/cv" },
    { name: `${english ? "about" : "about"}`, to: "/about" },
  ];
  const navigate = useNavigate();
  const [dateState, setDateState] = useState(new Date());
  const [navMenu, setNavMenu] = useState(false);

  useEffect(() => {
    setInterval(() => setDateState(new Date()), 500);
    function listener(e: { key: string }) {
      const key = e.key;
      if (!isNaN(key) && !(key >= navElements.length + 1)) {
        navigate(navElements[key - 1].to);
      }
    }

    window.addEventListener("keydown", listener);
    return () => {
      window.removeEventListener("keydown", listener);
    };
  }, [navigate]);

  return (
    <>
      <div
        className={`fixed nav transition-[bottom] left-1/2 z-10 -translate-x-1/2 bg-white outline-taf outline-outline ${navMenu ? "bottom-10" : "-bottom-100"}`}
      >
        <div className="flex flex-col text-xl">
          {navElements.map((element, i) => {
            const current = window.location.pathname === element.to;
            return (
              <button
                className={`p-2 cursor-pointer transition flex font-semibold justify-between outline-taf ${current ? "bg-blue forced-colors:text-highlight z-20" : "first:bg-yellow z-10 forced-colors:text-link-text"} uppercase first:mt-0 mt-[4px] active:z-30 active:bg-red`}
                key={i}
                onClick={() => {
                  navigate(element.to);
                }}
              >
                <span className="select-none">{current ? "{" : "["}</span>
                <span className="px-2">{element.name}</span>
                <span className="select-none">{current ? "}" : "]"}</span>
              </button>
            );
          })}
        </div>
      </div>

      <nav className="fixed outline-taf z-20 outline-outline bg-white bottom-0 md:top-0 h-fit w-dvw">
        <div className="flex justify-between w-full mx-auto">
          <div className="flex">
            <button
              onClick={() => {
                navigate("/");
              }}
              className="transition z-10 forced-colors:text-link-text cursor-pointer outline-outline bg-yellow outline-taf hover:bg-red  active:bg-red hover:z-10 p-2"
            >
              <p className="font-black font-header">
                Taf
                <span className="text-blue forced-colors:text-link-text">
                  .
                </span>
              </p>
            </button>
            <button
              onClick={() => {
                if (!english) {
                  language.set("en");
                } else {
                  language.set("nl");
                }
              }}
              className="flex cursor-pointer z-10 forced-colors:text-link-text justify-center outline-taf outline-outline ml-1 bg-red hover:bg-blue active:bg-blue transition px-2 items-center"
            >
              <span className="font-icons select-none mr-1 text-xl">󰗊</span>
              <span className="uppercase font-bold text-sm">{language.is}</span>
            </button>
          </div>

          <button
            onBlur={() => {
              setTimeout(() => {
                setNavMenu(false);
              }, 200);
            }}
            onClick={() => {
              if (navMenu === false) {
                setNavMenu(true);
              } else {
                setNavMenu(false);
              }
            }}
            className={`forced-colors:text-link-text md:hidden block cursor-pointer p-2 relative transition ${navMenu ? "bg-red " : "bg-blue"} outline-taf hover:bg-yellow  active:bg-yellow hover:z-10`}
          >
            <span className="font-icons select-none px-1"></span>
          </button>
          <div className="hidden md:block">
            {navElements.map((element, i) => {
              const current = window.location.pathname === element.to;
              return (
                <button
                  className={`uppercase cursor-pointer relative transition p-1 px-2 outline-taf hover:bg-red  active:bg-red hover:z-10 ml-[4px] outline-outline font-semibold h-full ${current ? " bg-blue forced-colors:text-highlight z-20" : "first:bg-yellow forced-colors:text-link-text"}`}
                  key={i}
                  onClick={() => {
                    navigate(element.to);
                  }}
                >
                  <div className="flex h-full">
                    <div className="flex h-full mr-1 items-start text-lg">
                      {element.name}
                    </div>
                    <div
                      className={`flex text-[0.6rem] select-none h-full items-end`}
                    >
                      {i + 1 > 9 ? `${i + 1}` : `0${i + 1}`}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
}
