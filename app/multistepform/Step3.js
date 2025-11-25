"use client";

import { useDispatch, useSelector } from "react-redux";
import { updateField, prevStep } from "../../store/formSlice";
import { useRouter } from "next/navigation";

export default function Step3() {
  const dispatch = useDispatch();
  const router = useRouter();
  const data = useSelector((state) => state.form.data);

  const handleSubmit = () => {
    console.log("Final Data:", data);

    // Redirect to results page
    router.push("/result");
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md mt-6">
      <h2 className="text-xl font-semibold mb-4">Step 3 — Address</h2>

      <input
        type="text"
        placeholder="Enter your address"
        className="w-full border p-2 rounded mb-4"
        value={data.address}
        onChange={(e) => dispatch(updateField({ address: e.target.value }))}
      />

      <div className="flex justify-between">
        <button
          className="px-4 py-2 bg-gray-300 rounded"
          onClick={() => dispatch(prevStep())}
        >
          Back
        </button>

        <button
          className="px-4 py-2 bg-green-600 text-white rounded"
          onClick={handleSubmit}
        >
          Submit
        </button>
      </div>
    </div>
  );
}
