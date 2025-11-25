'use client';

import { useSelector } from 'react-redux';
import Step1 from './Step1';
import Step2 from './Step2';
import Step3 from './Step3';
import UploadImage from './UploadImage';

export default function MultiStepPage() {
  const step = useSelector((state) => state.form.step);

  return (
    <>
      {step === 1 && <Step1 />}
      {step === 2 && <Step2 />}
      {step === 3 && <UploadImage />}
      {step === 4 && <Step3 />}
    </>
  );
}
