import { useState } from "react";

function AuthModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">

      {/* Modal Box */}
      <div className="bg-white rounded-2xl p-8 w-[400px] relative text-center">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 text-xl"
        >
          ✕
        </button>

        {/* STEP 1 */}
        {step === 1 && (
          <>
            <div className="text-4xl mb-4">🔥</div>

            <h2 className="text-2xl font-bold mb-4">
              Create account
            </h2>

            <p className="text-gray-500 text-sm mb-6">
              By continuing, you agree to our Terms & Privacy Policy.
            </p>

            <button
              onClick={() => setStep(2)}
              className="w-full bg-blue-500 text-white py-3 rounded-full font-semibold"
            >
              Continue with Google
            </button>
          </>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <>
            <h2 className="text-xl font-bold mb-4">
              Choose an account
            </h2>

            <div className="border rounded-lg p-4 text-left cursor-pointer hover:bg-gray-100"
              onClick={onClose}
            >
              <p className="font-semibold">Satya Deshamsetti</p>
              <p className="text-sm text-gray-500">
                example@gmail.com
              </p>
            </div>

            <div className="mt-4 text-blue-500 cursor-pointer">
              Use another account
            </div>
          </>
        )}

      </div>
    </div>
  );
}

export default AuthModal;