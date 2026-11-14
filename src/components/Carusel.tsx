import { SkillsContext, IconsContext } from "../App";
import { useContext } from "react";

export default function Carusel({ reverse }: { reverse?: boolean }) {
  const skillList = useContext(SkillsContext);
  const icons = useContext(IconsContext);
  const Content = () => {
    return (
      <>
        {skillList.map((skill, i) => {
          return (
            <div
              key={i}
              className="text-light flex items-center select-none text-nowrap"
            >
              <p className="text-xl font-roboto font-black mx-4">
                <span className={`font-icons font-normal`}>
                  {icons[skill].icon}
                </span>
                <span className="font-jetbrains"> </span>
                {icons[skill].name}
              </p>
              <div className="mx-12">
                <p className="text-main text-4xl font-black">*</p>
              </div>
            </div>
          );
        })}
      </>
    );
  };
  return (
    <div className="border-y-2 border-outline bg-les-soft-peach flex sticky -top-100 justify-center py-2">
      <div className="overflow-hidden w-full max-w-[96rem] 2xl:mask-x-from-80% 2xl:mask-x-to-100%">
        <div
          className={`${reverse ? "animate-scroll-reverse" : "animate-scroll"} w-fit flex`}
        >
          <Content></Content>
          <Content></Content>
        </div>
      </div>
    </div>
  );
}
