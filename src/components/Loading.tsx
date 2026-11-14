import { useAsciiText, georgia11 } from "react-ascii-text";
import { useState, useEffect } from "react";
import TypewriterComponent from "typewriter-effect";

export default function Loading() {
  const [loading, setLoading] = useState(true);

  const asciiTextRef = useAsciiText({
    font: georgia11,
    text: "Taf.",
  });
  const [startCommand, setStartCommand] = useState(false);

  const [text, setText] = useState("");

  useEffect(() => {
    let i = 0;
    const frames = ["Loading", "Loading.", "Loading..", "Loading..."];
    setInterval(() => {
      if (i >= frames.length - 1) {
        i = 0;
      } else {
        i++;
      }

      setText(frames[i]);
    }, 400);
  }, []);

  return (
    <div
      className={`h-dvh transition-all duration-500 outline-1 outline-ter-white ${loading ? "top-0" : "top-[-120%] pointer-events-none"} w-dvw z-900 left-0 fixed`}
    >
      <div
        className={`bg-ter-black w-full h-full text-ter-white p-2 font-jetbrains font-medium nl transition`}
      >
        <div className="">
          <p className="">
            <span className="text-ter-green">
              <span className="font-icons"></span> user{" "}
            </span>{" "}
            <span className="text-ter-blue">
              <span className="font-icons"></span> ~
            </span>
          </p>
          <div className=" flex">
            <p className="text-ter-green font-icons"></p>
            <TypewriterComponent
              options={{ cursor: "", delay: { max: 60, min: 40 } }}
              onInit={(typewriter) => {
                typewriter
                  .typeString(`npm run dev`)
                  .pauseFor(400)
                  .callFunction(() => {
                    console.log("done");
                    setStartCommand(true);
                  })
                  .pauseFor(1000)
                  .callFunction(() => {
                    setLoading(false);
                  })
                  .start();
              }}
            ></TypewriterComponent>
          </div>
          <div className={`${startCommand ? "" : "hidden"}`}>
            <pre>{` `}</pre>
            <p className="">{"> "}portfolio@0.0.0 dev</p>
            <p className="">
              {"> "}
              VITE
            </p>
          </div>
          <pre>{`\n`}</pre>
          <div
            className={`${startCommand ? "" : "hidden"} pl-8 text-jetbrains`}
          >
            <p>
              <span className="text-ter-green font-semibold">VITE</span>{" "}
              <span className="text-ter-green">v8.3.1</span>
              {"  "}
              <span>ready in</span> <span className="font-semibold">185</span>{" "}
              <span>ms</span>
            </p>
          </div>
        </div>
        <div className="flex text-ter-blue fixed top-0 left-0 h-dvh w-dvw select-none justify-center items-center">
          <pre
            className={`${startCommand ? "hidden" : "hidden"}`}
            ref={asciiTextRef}
          ></pre>
        </div>
      </div>
    </div>
  );
}
