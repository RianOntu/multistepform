"use client";

import { useDispatch, useSelector } from "react-redux";
import { updateField, nextStep, prevStep } from "../../store/formSlice";

export default function Step2() {
  const dispatch = useDispatch();
  const { age } = useSelector((state) => state.form.data);

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-2xl shadow-lg border border-gray-100">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">
        Step 2 — Age
      </h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Your Age
          </label>
          <input
            type="number"
            placeholder="Enter your age"
            value={age}
            onChange={(e) =>
              dispatch(updateField({ age: Number(e.target.value) }))
            }
            className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
          />
        </div>

        <div className="flex items-center justify-between pt-2">
          <button
            onClick={() => dispatch(prevStep())}
            className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-xl font-medium shadow-sm transition transform hover:scale-[1.02] active:scale-[0.98]"
          >
            ← Back
          </button>

          <button
            onClick={() => dispatch(nextStep())}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold shadow-md transition transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}
