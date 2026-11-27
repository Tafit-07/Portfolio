import { useContext } from "react";
import { IconsContext, LangContext } from "../App";

export default function CVProjects({ projects }) {
  const icons = useContext(IconsContext);
  const language = useContext(LangContext);
  const english = language.is === "en";
  return (
    <div>
      {projects.map((project, i) => {
        const colors = ["red", "yellow", "blue", "red", "yellow", "blue"];
        if (i < 2) {
          return (
            <div key={i}>
              <div className={`px-4 p-1`}>
                <h3 className="text-xl text-nowrap font-header font-black">
                  {english ? `${project.title.en}` : `${project.title.nl}`}
                  {" - "}
                  {project.type.map((type, iIcon) => {
                    return (
                      <span
                        key={`${iIcon}`}
                        className="font-icons text-lg mx-1 first:ml-0 select-none"
                      >
                        {icons[type].icon}
                      </span>
                    );
                  })}
                </h3>
              </div>
              <div className="flex flex-col mt-1 outline-taf outline-outline">
                <div className="grid grid-cols-8">
                  <div className="col-span-3 outline-taf outline-outline select-none">
                    <img
                      className="w-full h-full object-cover"
                      src={project.img[0].img}
                      alt={
                        english
                          ? `${project.img[0].alt.en}`
                          : `${project.img[0].alt.nl}`
                      }
                    />
                  </div>
                  <div className="flex justify-between outline-taf outline-outline ml-1 col-span-5">
                    <div className={`px-4 py-1 pb-2`}>
                      <a
                        className="underline italic decoration-1 opacity-60 before:content-[''] before:not-italic before:decoration-0 before:mr-1 before:font-icons before:select-none"
                        href={project.link}
                      >
                        {project.link.split(":")[1].slice(2)}
                      </a>
                      <p className={``}>
                        {english ? `${project.text.en}` : `${project.text.nl}`}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        }
      })}
    </div>
  );
}
