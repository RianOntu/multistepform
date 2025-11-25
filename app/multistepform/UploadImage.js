'use client';

import { useDispatch, useSelector } from 'react-redux';
import { prevStep, nextStep, updateImage } from '../../store/formSlice';
import { useState } from 'react';
import Image from 'next/image';
import { FaCloudUploadAlt } from 'react-icons/fa';

export default function UploadImage() {
  const dispatch = useDispatch();
  const savedImage = useSelector((state) => state.form.data.profileImage);

  const [localPreview, setLocalPreview] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFiles = (file) => {
    if (!file) return;

    // Local preview
    const localUrl = URL.createObjectURL(file);
    setLocalPreview(localUrl);

    // Convert to base64 + store name in Redux
    const reader = new FileReader();
    reader.onloadend = () => {
      dispatch(
        updateImage({
          image: reader.result,
          name: file.name,
        })
      );
    };
    reader.readAsDataURL(file);
  };

  const previewSrc = localPreview || savedImage;
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    handleFiles(droppedFile);
  };
  return (
    <div className='max-w-md mx-auto bg-white p-6 rounded-lg shadow-md mt-6'>
      <h2 className='text-xl font-semibold mb-4'>
        Step — Upload Profile Image
      </h2>

      {/* Drag & Drop Zone */}
      <div
        className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-all ${
          isDragging
            ? 'border-blue-600 bg-blue-50'
            : 'border-gray-400 bg-gray-100'
        }`}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => document.getElementById('fileInput').click()}
      >
        <FaCloudUploadAlt className='text-4xl text-gray-500 mx-auto mb-2' />

        <p className='text-gray-600 font-medium'>Drag & Drop your image here</p>
        <p className='text-sm text-gray-500 mt-1'>or click to browse</p>

        <input
          id='fileInput'
          type='file'
          accept='image/*'
          className='hidden'
          onChange={(e) => handleFiles(e.target.files[0])}
        />
      </div>

      {/* Preview */}
      {previewSrc && (
        <div className='flex justify-center mt-4'>
          <Image
            src={previewSrc}
            alt='Preview'
            width={220}
            height={220}
            className='rounded-lg border shadow'
          />
        </div>
      )}

      {/* Buttons */}
      <div className='flex justify-between mt-6'>
        <button
          className='px-4 py-2 bg-gray-300 rounded'
          onClick={() => dispatch(prevStep())}
        >
          Back
        </button>

        <button
          className='px-4 py-2 bg-blue-600 text-white rounded'
          onClick={() => dispatch(nextStep())}
        >
          Next →
        </button>
      </div>
    </div>
  );
}
