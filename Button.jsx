import { useNavigate } from 'react-router'

function Button({ children, variant = 'primary', to }) {
  const navigate = useNavigate()
  const style = variant === 'primary'
    ? 'bg-primary text-white'
    : 'bg-primary-light text-primary'

  return (
    <button onClick={() => to && navigate(to)} className={`w-full h-11 mb-4 rounded-lg font-bold cursor-pointer ${style}`}>
      {children}
    </button>
  )
}

export default Button