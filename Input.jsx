import { useState } from 'react'

function Input({ label, type = 'text' }) {
  const [show, setShow] = useState(false)
  const isPassword = type === 'password'

  return (
    <label className="block mb-4">
      <span className="text-gray-500">{label} <span className="text-red-500">*</span></span>
      <div className="relative mt-1">
        <input
          type={isPassword && show ? 'text' : type}
          className="w-full h-12 px-3 pr-12 border border-gray-200 rounded-md"
        />
        {isPassword && (
          <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-3 text-gray-500">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
              <circle cx="12" cy="12" r="3" />
              {!show && <line x1="4" y1="4" x2="20" y2="20" />}
            </svg>
          </button>
        )}
      </div>
    </label>
  )
}

export default Input