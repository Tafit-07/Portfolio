import { useEffect, useState, useContext } from "react";
import { LangContext } from "../App";

export default function ImgCarusel({ images }) {
  const [imageIndex, setImageIndex] = useState(0);
  const [hover, setHover] = useState(false);
  const language = useContext(LangContext);
  const english = language.is === "en";

  function showNext() {
    setImageIndex((index) => {
      if (index === images.length - 1) {
        return 0;
      } else {
        return index + 1;
      }
    });
  }

  function showPrev() {
    setImageIndex((index) => {
      if (index === 0) {
        return images.length - 1;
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
    <>
      <div
        className="relative aspect-video outline-taf outline-outline"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <div
          className={`absolute z-10 flex flex-col-reverse w-full justify-between h-full ${images.length > 2 ? "flex" : "hidden"}`}
        >
          <div className="flex  h-10 bg-white outline-taf outline-outline w-full justify-center">
            <button
              className="aspect-square text-xl bg-white outline-taf outline-outline hover:bg-blue active:bg-blue transition"
              onClick={() => {
                showPrev();
              }}
            >
              <span className="font-icons"></span>
            </button>
            {images.map((img, i) => {
              return (
                <button
                  key={i}
                  onClick={() => {
                    setImageIndex(i);
                  }}
                  className={`${i === imageIndex ? "bg-red aspect-2/1" : "aspect-square"} flex justify-end items-end hover:bg-yellow items-end active:bg-yellow outline-outline outline-taf transition-all ml-1`}
                >
                  <span className="px-1">
                    {i + 1 < 10 ? `0${i + 1}` : `${i + 1}`}
                  </span>
                </button>
              );
            })}
            <button
              className="aspect-square text-xl bg-white ml-1 outline-taf outline-outline hover:bg-blue active:bg-blue transition"
              onClick={() => {
                showNext();
              }}
            >
              <span className="font-icons"></span>
            </button>
          </div>
        </div>
        <div
          className={`overflow-hidden ${images.length > 2 ? "pb-11" : ""} w-full flex flex-row`}
        >
          {images.map((img, i) => {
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
    </>
  );
}
