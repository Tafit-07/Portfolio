import TaFit from "../assets/TaFit.jpeg";
import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router";
import { IconsContext, LangContext, SkillsContext } from "../App";

export default function Home() {
  const [age, setAge] = useState(new Date());
  const navigate = useNavigate();
  const language = useContext(LangContext);
  const skills = useContext(SkillsContext);
  const icons = useContext(IconsContext);
  const english = language.is === "en";

  useEffect(() => {
    const now = new Date();
    const birth = new Date(2007, 9, 29, 13, 25);
    const years =
      12 + (now.getMonth() - birth.getMonth()) > 12
        ? now.getFullYear() - birth.getFullYear()
        : now.getFullYear() - birth.getFullYear() - 1;
    const months =
      12 + (now.getMonth() - birth.getMonth()) > 12
        ? 11 + (now.getMonth() - birth.getMonth()) - 12
        : 11 + (now.getMonth() - birth.getMonth());
    setAge({ years: years, months: months });
    setInterval(() => {}, 1000);
  }, []);
  return (
    <div className="snap-y snap-mandatory relative overflow-y-scroll h-full max-h-dvh">
      <section className="h-dvh md:pb-0 pb-10 md:pt-10 top-0 flex flex-col justify-between snap-mandatory snap-start">
        <div className="flex flex-col md:flex-row h-full">
          <div className="flex">
            <div className="bg-white hidden md:block mt-1 mr-1 outline-taf outline-outline">
              <div className="h-1/6 p-16 bg-red border-b-4 border-outline"></div>
            </div>
            <div className="flex flex-col w-full">
              <div className="flex">
                <h1 className="text-title outline-taf md:mt-1 outline-outline w-fit px-4 md:py-4 font-header font-black">
                  <span className="flex">
                    Portfolio
                    <span className="select-none text-main">.</span>
                  </span>
                </h1>
                <div className="bg-blue w-full h-full outline-outline outline-taf"></div>
              </div>
              <div className="hidden md:flex w-full outline-taf outline-outline">
                <div className="bg-black w-full outline-taf  outline-outline"></div>
                <p className="outline-taf outline-outline text-yellow p-2 bg-yellow">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Temporibus odio sunt, fuga possimus quae voluptatem nesciunt
                  libero quam animi nostrum hic maxime quod et, sit placeat
                  natus laudantium incidunt sint minima rem in quibusdam a
                  cupiditate eum. Quae, cupiditate.
                </p>
              </div>
              <div className="hidden md:flex flex-col h-full">
                <div className="h-1/4 bg-white mt-1 outline-taf outline-outline flex">
                  <div className="w-full"></div>
                  <div className="w-1/6 bg-red outline-taf outline-outline"></div>
                </div>
                <div className="h-full mt-1 flex">
                  <div className="w-1/3 outline-taf outline-outline h-full flex flex-col justify-end">
                    <div className="h-1/2 bg-blue outline-outline outline-taf"></div>
                  </div>
                  <div className="w-full flex justify-end h-full">
                    <div className="w-1/10 h-full bg-black outline-taf outline-outline"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-px max-w-3xl md:border-l-4 border-outline">
            <div className="col-span-4 flex justify-center flex-col">
              <div className="flex justify-between">
                <div className="bg-white w-1/2 outline-outline px-3 py-2 outline-taf mt-px">
                  <h2 className="font-header font-black text-header">
                    Tijn.A.Fit
                  </h2>
                  <p>
                    {english ? "Age" : "Leeftijd"}: {age.years}{" "}
                  </p>
                </div>
                <div className="w-1/2 outline-taf mt-px outline-outline">
                  <img
                    src={TaFit}
                    alt=""
                    className="aspect-square object-cover"
                  />
                </div>
              </div>
              <p className="p-2 bg-yellow outline-taf outline-outline mt-px">
                {english
                  ? `I am a goal‑oriented and detail‑focused Web Development student with a strong interest in Front‑end development. I enjoy creating user‑friendly and visually appealing websites. I also love puzzling with code and discovering how software works behind the scenes. When building websites, I pay attention not only to the visual design but also to usability and the finer details. I am motivated to continue developing my technical skills and to keep challenging myself.`
                  : `Ik ben een doelgerichte en zorgvuldige student Web Developer met een interesse in Front-end development. Ik haal veel plezier uit het bouwen van gebruiksvriendelijke en visueel aantrekkelijke websites. Daarnaast vind ik het leuk om te puzzelen met code en te ontdekken hoe software precies werkt. Bij het bouwen van websites let ik niet alleen op het uiterlijk, maar ook op gebruiksvriendelijkheid en details. Ik ben gemotiveerd om mijn technische vaardigheden verder te ontwikkelen en mezelf te blijven uitdagen.`}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="md:pb-0 pb-10 md:pt-10 mt-1 top-0 outline-taf outline-outline bg-dark bg-white h-dvh snap-mandatory snap-start">
        <h2 className="text-header font-black px-2 font-header">
          {english ? `My Skills` : `Mijn Skills`}
          <span className="text-main">.</span>
        </h2>
        <div className="px-2">
          <ul>
            {skills.map((skill, i) => {
              return (
                <li key={i}>
                  <span className="font-icons select-none">
                    {icons[skill].icon}{" "}
                  </span>
                  {icons[skill].name}
                </li>
              );
            })}
          </ul>
          <h3 className="font-black font-header text-sub-header">
            {english ? "Languages" : "Talen"}
            <span className="text-blue">.</span>
          </h3>
          <ul>
            <li>
              <span className="font-icons select-none">󰧱 </span>
              {english ? "Dutch(native)" : "Nederlands(native)"}
            </li>
            <li>
              <span className="font-icons select-none">󰡗 </span>
              {english ? "English(professional)" : "Engels(professioneel)"}
            </li>
          </ul>
        </div>
      </section>

      <section className="h-dvh bg-white outline-taf outline-outline mt-1 snap-mandatory snap-start">
        <div className="w-dvw h-dvh md:pb-0 pb-10 md:pt-10">
          <div className="p-2 h-full w-full">
            <h2 className="font-header font-black text-header">
              Contact
              <span className="text-main">.</span>
            </h2>
          </div>
        </div>
      </section>
    </div>
  );
}
