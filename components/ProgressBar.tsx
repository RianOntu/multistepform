"use client";

import { useSelector } from "react-redux";

export default function ProgressBar() {
  const step = useSelector((state) => state.form.step);
  const totalSteps = 4; // change based on your number of steps

  return (
    <div className="max-w-md mx-auto mb-6">
      <div className="flex justify-between mb-2">
        {[...Array(totalSteps)].map((_, index) => {
          const current = index + 1;

          return (
            <div key={index} className="flex-1 flex flex-col items-center">
             

              {index < totalSteps  && (
                <div
                  className={`h-1 w-full mt-1 
                    ${step >= current ? "bg-blue-600" : "bg-gray-300"}`}
                ></div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
