"use client";

import { useDispatch, useSelector } from "react-redux";
import { updateField, nextStep } from "../../store/formSlice";

export default function Step1() {
  const dispatch = useDispatch();
  const { name, email } = useSelector((state) => state.form.data);

  const handleNext = () => {
    dispatch(nextStep());
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-2xl shadow-lg border border-gray-100">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">
        Step 1 — Basic Info
      </h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Name
          </label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => dispatch(updateField({ name: e.target.value }))}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Email
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => dispatch(updateField({ email: e.target.value }))}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
          />
        </div>

        <button
          onClick={handleNext}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl shadow-md transition transform hover:scale-[1.02] active:scale-[0.98]"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
