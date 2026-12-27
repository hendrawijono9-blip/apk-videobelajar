import { FcGoogle } from 'react-icons/fc'

function GoogleButton({ text }) {
  return (
    <button className="w-full h-11 flex items-center justify-center gap-2 border border-gray-200 rounded-lg font-bold text-gray-600">
      <FcGoogle size={22} />
      {text}
    </button>
  )
}

export default GoogleButton