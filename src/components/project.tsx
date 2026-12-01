import { useContext, useState, useEffect } from "react";
import { IconsContext, LangContext } from "../App";

export default function Project({ project }) {
  const language = useContext(LangContext);
  const english = language.is === "en";
  const icons = useContext(IconsContext);

  const [imageIndex, setImageIndex] = useState(0);
  const [hover, setHover] = useState(false);

  function showNext() {
    setImageIndex((index) => {
      if (index === project.img.length - 1) {
        return 0;
      } else {
        return index + 1;
      }
    });
  }

  function showPrev() {
    setImageIndex((index) => {
      if (index === 0) {
        return project.img.length - 1;
      } else {
        return index - 1;
      }
    });
  }

  useEffect(() => {
    const interval = setInterval(() => {
      if (!hover) {
        showNext();
      }
    }, 10000);

    return () => {
      clearInterval(interval);
    };
  }, [hover]);

  return (
    <div className="outline-outline mt-1 outline-taf mr-10 h-dvh max-h-dvh overflow-hidden md:pb-0 pb-10 md:pt-10 top-0 snap-mandatory snap-start">
      <div className="outline-taf outline-outline bg-red p-2">
        <h2 className="text-header font-header -my-4 font-black">
          {english ? `${project.title.en}` : `${project.title.nl}`}
          <span className="text-blue">.</span>
        </h2>
      </div>
      <div className="grid grid-cols-12">
        <div className="mt-1 col-span-12 md:col-span-8">
          <div
            className="relative aspect-video outline-taf outline-outline"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
          >
            <div
              className={`absolute z-10 flex flex-col-reverse w-full justify-between h-full ${project.img.length > 2 ? "flex" : "hidden"}`}
            >
              <div className="flex  h-10 bg-white outline-taf outline-outline w-full justify-center">
                <button
                  className="forced-colors:text-link-text z-10 aspect-square cursor-pointer select-none text-xl bg-white outline-taf outline-outline hover:bg-blue active:bg-blue transition"
                  onClick={() => {
                    showPrev();
                  }}
                >
                  <span className="font-icons">󰅁</span>
                </button>
                {project.img.map((img, i) => {
                  return (
                    <button
                      key={i}
                      onClick={() => {
                        setImageIndex(i);
                      }}
                      className={`${i === imageIndex ? "bg-red aspect-2/1" : "aspect-square"} forced-colors:text-link-text z-10 cursor-pointer select-none flex justify-end items-end hover:bg-yellow items-end active:bg-yellow outline-outline outline-taf transition-all ml-1`}
                    >
                      <span className="px-1">
                        {i + 1 < 10 ? `0${i + 1}` : `${i + 1}`}
                      </span>
                    </button>
                  );
                })}
                <button
                  className="forced-colors:text-link-text z-10 aspect-square cursor-pointer select-none text-xl bg-white ml-1 outline-taf outline-outline hover:bg-blue active:bg-blue transition"
                  onClick={() => {
                    showNext();
                  }}
                >
                  <span className="font-icons">󰅂</span>
                </button>
              </div>
            </div>
            <div
              className={`overflow-hidden ${project.img.length > 2 ? "pb-11" : ""} w-full flex flex-row`}
            >
              {project.img.map((img, i) => {
                return (
                  <img
                    loading="lazy"
                    key={i}
                    style={{ translate: `${-100 * imageIndex}%` }}
                    className="transition min-w-full object-cover aspect-video"
                    src={img.img}
                    alt={english ? `${img.alt.en}` : `${img.alt.nl}`}
                  />
                );
              })}
            </div>
          </div>
        </div>
        <div className="outline-outline col-span-12 md:col-span-4 outline-taf mt-1">
          <div className="bg-yellow flex flex-row mb-1 outline-taf outline-outline">
            <div className="outline-outline w-fit bg-blue p-1 px-2 outline-taf">
              {project.type.map((type, i) => {
                return (
                  <span key={i} className="font-icons select-none">
                    {icons[type].icon}{" "}
                  </span>
                );
              })}
            </div>
            <div className="p-1 px-2">
              <a
                target="_blank"
                className="underline transition before:content-[''] before:not-italic before:decoration-0 before:mr-1 before:font-icons before:select-none italic decoration-2 decoration-black/0 hover:decoration-blue"
                href={project.link}
              >
                {project.link.split(":")[1].slice(2)}
              </a>
            </div>
          </div>
          <div className="px-3 py-2 my-1">
            <p>{english ? `${project.text.en}` : `${project.text.nl}`}</p>
          </div>
          <div
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
          >
            <div className="outline-outline flex outline-taf bg-blue">
              <div className="bg-red px-2 py-4 outline-outline outline-taf font-bold md:ml-1">
                <p className="select-none">
                  {imageIndex + 1 < 9
                    ? `0${imageIndex + 1}`
                    : `${imageIndex + 1}`}
                </p>
              </div>
              <div className="p-2">
                <h3 className="font-header font-black text-3xl">
                  {english
                    ? `${project.img[imageIndex].name.en}`
                    : `${project.img[imageIndex].name.nl}`}
                </h3>
              </div>
            </div>
            <div>
              <p className="p-2">
                {english
                  ? `${project.img[imageIndex].description.en}`
                  : `${project.img[imageIndex].description.nl}`}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
