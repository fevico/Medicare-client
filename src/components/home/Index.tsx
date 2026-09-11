import { Plus, Calendar } from 'lucide-react'
import Department from './Department'
import { useNavigate } from 'react-router-dom'

const Index = () => {
  const navigate = useNavigate()
  
  const handleBookAppointment = () => {
    navigate("/book-appointment");
  }
  return (
    <>
    <section className='flex flex-col items-center justify-center bg-slate-50 py-16 px-4 text-center'>
      {/* Top Icon Box */}
      <div className='bg-indigo-900 text-white p-3 rounded-2xl mb-6 shadow-sm'>
        <Plus className='w-8 h-8' />
      </div>

      {/* Main Heading */}
      <h1 className='text-3xl md:text-4xl font-bold text-gray-900 mb-3'>
        Your health, our priority
      </h1>

      {/* Description Text */} 
      <p className='text-gray-500 max-w-md mb-8 text-sm md:text-base leading-relaxed'>
        Book an appointment with one of our specialists in under two minutes. No account needed.
      </p>

      {/* CTA Button */}
      <button onClick={handleBookAppointment} className='flex items-center gap-2 bg-indigo-900 hover:bg-indigo-950 text-white font-medium px-6 py-3 rounded-xl transition-colors shadow-sm'>
        <Calendar className='w-4 h-4' />
        <span >Book an Appointment</span>
      </button>
    </section>
    {/* department */}
    <Department/>
    </>
  )
}

export default Index