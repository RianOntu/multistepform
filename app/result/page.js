'use client';

import { useSelector, useDispatch } from 'react-redux';

import { resetForm } from '../../store/formSlice';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function ResultPage() {
  const dispatch = useDispatch();
  const data = useSelector((state) => state.form.data);
  const router = useRouter();

  return (
    <div className='max-w-md mx-auto bg-white p-6 rounded-lg shadow-md mt-6'>
      <h2 className='text-2xl font-semibold mb-4 text-center'>
        Form Submission Result
      </h2>

      <div className='space-y-3'>
        <p>
          <strong>Name:</strong> {data.name}
        </p>
        <p>
          <strong>Email:</strong> {data.email}
        </p>
        <p>
          <strong>Age:</strong> {data.age}
        </p>
        <p>
          <strong>Address:</strong> {data.address}
        </p>

        {data.profileImage && (
          <div className='mt-4'>
            <p className='font-semibold'>Uploaded Image:</p>
            <Image
              src={data.profileImage}
              alt='Uploaded'
              width={220}
              height={220}
              unoptimized
              className='rounded-lg border shadow'
            />
            <p className='text-sm mt-2'>
              <strong>File Name:</strong> {data.profileImageName}
            </p>
          </div>
        )}
      </div>
      <button
        onClick={() => {
          dispatch(resetForm());
          router.push('/multistepform');
        }}
        className='px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-xl font-medium shadow-sm transition transform hover:scale-[1.02] active:scale-[0.98]'
      >
        ← Go Back To Home
      </button>
    </div>
  );
}
