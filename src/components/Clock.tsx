import { useState, useEffect } from "react";

export default function Clock() {
  const indicators = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  const [dateState, setDateState] = useState(new Date());

  useEffect(() => {
    setInterval(() => setDateState(new Date()), 500);
  }, []);

  return (
    <>
      <div className="aspect-square z-1 w-xs rounded-full relative bg-dark">
        <div className="absolute h-full top-0 aspect-square">
          {indicators.map((indicator, i) => {
            const rot = (360 / indicators.length) * i + 120;
            let ind = (
              <div className="bg-slate-50 border-2 border-slate-600 h-6 aspect-square rounded-full"></div>
            );
            if (indicator == 3 || indicator == 6 || indicator == 9) {
              ind = (
                <div className="bg-slate-50 border-2 border-slate-600 h-5 w-10"></div>
              );
            } else if (indicator == 12) {
              ind = (
                <div className="flex justify-between flex-col h-8">
                  <div className="bg-white border-2 border-slate-600 w-10 h-3/7"></div>
                  <div className="bg-white border-2 border-slate-600 w-10 h-3/7"></div>
                </div>
              );
            }
            return (
              <div
                key={i}
                style={{ transform: `rotate(${rot}deg)` }}
                className="w-full h-10 absolute flex -translate-1/2 top-1/2 left-1/2"
              >
                <div className="h-10 aspect-square flex justify-center items-center">
                  {ind}
                </div>
              </div>
            );
          })}
        </div>

        <div className="relative h-full top-0 aspect-square">
          <div
            style={{
              transform: `rotate(${(360 / 12) * (dateState.getHours() + (dateState.getMinutes() / 60) * 1) + 90}deg)`,
            }}
            className="h-10 absolute w-full top-1/2 left-1/2 -translate-1/2 flex items-center"
          >
            <div className="w-1/2 flex justify-end">
              <div className="bg-white h-3 w-5/7"></div>
            </div>
          </div>
          <div
            style={{
              transform: `rotate(${(360 / 60) * (dateState.getMinutes() + (dateState.getSeconds() / 60) * 1) + 90}deg)`,
            }}
            className="h-10 absolute w-full top-1/2 left-1/2 -translate-1/2 flex items-center"
          >
            <div className="w-1/2 flex justify-end">
              <div className="bg-white h-2 w-5/6"></div>
            </div>
          </div>
          <div
            style={{
              transform: `rotate(${(360 / 60) * dateState.getSeconds() + 90}deg)`,
            }}
            className="h-10 absolute w-full top-1/2 left-1/2 -translate-1/2 flex items-center"
          >
            <div className="w-1/2 flex justify-end">
              <div className="h-1 w-9/10 bg-blue-900"></div>
            </div>
          </div>
          <div className="w-7 absolute aspect-square bg-slate-800 top-1/2 left-1/2 -translate-1/2 rounded-full"></div>
        </div>
      </div>
    </>
  );
}
