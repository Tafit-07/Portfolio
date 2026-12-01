import { useState, useEffect, useContext } from "react";
import { LangContext, ProjectsContext } from "../App";
import Project from "../components/project";

export default function Timeline() {
  const language = useContext(LangContext);
  const projects = useContext(ProjectsContext);
  const english = language.is === "en";

  const [currentChapter, setCurrentChapter] = useState(-1);

  useEffect(() => {
    const scrollContainer = document.getElementById("scroll-container");
    function event(e) {
      const chapterHeight = e.target.scrollHeight / (projects.length + 1);
      const scrollPosition = e.target.scrollTop - chapterHeight / 2;

      for (let i = -2; i < projects.length; i++) {
        const chapter = projects[i];
        if (
          scrollPosition >= chapterHeight * i &&
          scrollPosition < chapterHeight * (i + 1)
        ) {
          if (chapter != undefined) {
            setCurrentChapter(i);
          } else {
            setCurrentChapter(-1);
          }
        }
      }
    }
    scrollContainer!.addEventListener("scroll", event);
    return () => {
      scrollContainer!.removeEventListener("scroll", event);
    };
  }, []);

  return (
    <div
      id="scroll-container"
      className="max-h-dvh min-h-dvh snap-y snap-mandatory overflow-y-scroll"
    >
      <section className="md:pb-0 pb-10 md:pt-10 text-light mr-11 h-dvh snap-start">
        <div className="flex h-full">
          <div className="hidden md:flex w-30 outline-outline flex-col-reverse outline-taf">
            <div className="h-1/3 outline-taf outline-outline flex">
              <div className="h-full w-1/2 bg-black outline-taf outline-outline"></div>
            </div>
          </div>
          <div className="h-full w-full md:ml-1">
            <div className="outline-taf outline-outline flex">
              <div className="w-20 bg-blue"></div>
              <h2 className="text-header bg-white px-2 outline-taf outline-outline w-fit font-header font-black">
                {english ? "Projects" : "Projecten"}
                <span className="text-main">.</span>
              </h2>
              <div className="bg-white"></div>
            </div>
            <div className="outline-taf outline-outline mt-1 flex">
              <div className="w-15"></div>
              <div className="bg-red outline-taf outline-outline">
                <p className="max-w-200 p-1">
                  {english
                    ? "Here you can see the projects i've done"
                    : "Hier zie je de projecten die ik gedaan heb"}
                </p>
              </div>
            </div>
            <div className="outline-taf bg-yellow w-80 mt-1 p-1 outline-outline">
              <p className="text-sub-header font-header font-black">
                {english ? `Projects` : `Projecten`}
              </p>
              <ul>
                {projects.map((project, i) => {
                  return (
                    <li key={i} className="ml-4">
                      <span className="select-none">
                        {i > 9 ? `${i + 1}` : `0${i + 1}`}
                      </span>
                      <button
                        className="forced-colors:text-link-text capitalize italic cursor-pointer transition underline decoration-2 decoration-black/0 hover:decoration-red px-2"
                        onClick={() => {
                          const scrollContainer =
                            document.getElementById("scroll-container");
                          const chapterHeight =
                            scrollContainer!.scrollHeight /
                            (projects.length + 1);
                          scrollContainer!.scrollTo({
                            left: 0,
                            top: chapterHeight * (i + 1),
                            behavior: "smooth",
                          });
                        }}
                      >
                        {english
                          ? `${project.title.en}`
                          : `${project.title.nl}`}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <div className="fixed z-10 w-10 h-full bg-white outline-taf outline-outline right-0 top-0 h-dvh-n -mt-1 md:mt-11 flex justify-center items-center">
        <div
          className={`text-light w-full flex flex-col justify-center items-end transition-transform`}
        >
          <button
            className={`forced-colors:text-link-text z-10 outline-taf cursor-pointer select-none outline-outline flex justify-center items-center w-10 hover:bg-yellow active:bg-yellow transition-all ${currentChapter === -1 ? "bg-red aspect-1/2" : "bg-blue aspect-square"}`}
            onClick={() => {
              const scrollContainer =
                document.getElementById("scroll-container");
              scrollContainer!.scrollTo({
                left: 0,
                top: 0,
                behavior: "smooth",
              });
            }}
          >
            <span className="font-icons">󰍜</span>
          </button>
          {projects.map((chapter, i) => {
            return (
              <button
                onClick={() => {
                  const scrollContainer =
                    document.getElementById("scroll-container");
                  const chapterHeight =
                    scrollContainer!.scrollHeight / (projects.length + 1);
                  scrollContainer!.scrollTo({
                    left: 0,
                    top: chapterHeight * (i + 1),
                    behavior: "smooth",
                  });
                }}
                className={`forced-colors:text-link-text z-10 outline-taf cursor-pointer select-none outline-outline flex justify-end hover:bg-yellow active:bg-yellow items-end p-1 mt-1 w-full transition-all ${currentChapter === i ? "bg-red aspect-1/2" : "aspect-square"}`}
                key={i}
              >
                {i + 1 > 9 ? `${i + 1}` : `0${i + 1}`}
              </button>
            );
          })}
        </div>
      </div>
      {projects.map((project, i) => {
        return (
          <div key={i}>
            <Project project={project}></Project>
          </div>
        );
      })}
    </div>
  );
}
