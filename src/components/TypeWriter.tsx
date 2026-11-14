import TypewriterComponent from "typewriter-effect";
import { renderToString } from "react-dom/server";

export default function TypeWriter({ children }) {
  return (
    <span className="flex">
      <TypewriterComponent
        options={{ cursor: "" }}
        onInit={(typewriter) => {
          typewriter.typeString(`${renderToString(children)}`).start();
        }}
      ></TypewriterComponent>
      <span className="animate-blink text-main">_</span>
    </span>
  );
}
