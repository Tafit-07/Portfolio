import { useContext } from "react";
import { IconsContext, LangContext } from "../App";

export default function CVProjects({ projects }) {
  const icons = useContext(IconsContext);
  const language = useContext(LangContext);
  const english = language.is === "en";
  return (
    <div>
      {projects.map((project, i) => {
        const colors = ["red", "blue", "yellow", "red", "blue", "yellow"];
        return (
          <div
            className="flex even:flex-row-reverse mt-1 outline-taf outline-outline"
            key={i}
          >
            <div className="w-fit select-none aspect-video">
              <img
                className="min-w-[4cm] h-full object-cover"
                src={project.img[0].img}
                alt={
                  english
                    ? `${project.img[0].alt.en}`
                    : `${project.img[0].alt.nl}`
                }
              />
            </div>
            <div className="z-2 outline-taf mr-1 outline-outline">
              <div className="flex">
                <div
                  className={`px-2 pb-1 outline-taf outline-outline mr-1 bg-${colors[i + 2]}`}
                >
                  <h3 className="text-xl text-nowrap font-header font-black">
                    {english ? `${project.title.en}` : `${project.title.nl}`}
                  </h3>
                  <a
                    className="text-[0.7rem] underline opacity-60"
                    href={project.link}
                  >
                    {project.link}
                  </a>
                </div>
                <div className="w-full">
                  <div className="flex outline-taf outline-outline bg-black">
                    <div className={`flex justify-end p-1 bg-${colors[1 + i]}`}>
                      {project.type.map((type, iIcon) => {
                        return (
                          <p key={iIcon} className="mx-0.5">
                            <span className="font-icons select-none text-[0.6rem]">
                              {icons[type].icon}
                            </span>
                          </p>
                        );
                      })}
                    </div>
                  </div>
                  <div></div>
                </div>
              </div>
              <p className={`mt-1 p-2 outline-taf outline-outline`}>
                {english ? `${project.text.en}` : `${project.text.nl}`}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
