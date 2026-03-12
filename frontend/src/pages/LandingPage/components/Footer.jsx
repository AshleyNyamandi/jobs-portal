import { Briefcase } from 'lucide-react'
import React from 'react'

const Footer = () => {
  return (
    <footer className='relative bg-gray-50 text-gray-900 overflow-hidden'>
        <div className='relative z-10 px-6 py-16'>
            <div className='max-w-6xl mx-auto'>
                {/* Main footer content */}
                <div className='text-center space-y-8'>
                    {/* logo */}
                    <div className='space-y-4'>
                        <div className='flex items-center justify-center space-x-2'>
                            <div className='w-10 h-10 bg-linear-to-r from-blue-500  to-purple-500 flex justify-center items-center rounded-lg'>
                                <Briefcase className='w-6 h-6 text-white' />
                            </div>
                            <h3 className='text-2xl font-bold text-gray-800'> JobPortal</h3>
                        </div>
                        <p className='text-sm text-gray-600 max-w-md mx-auto'>
                            Connecting talented professionals with innovative companies worldwide. Your Your career success is our mission.
                        </p>
                    </div>
                    {/* copyrights */}
                    <div className='space-y-2'>
                        <p className='text-sm text-gray-600'>&copy; {new Date().getFullYear()}</p>
                    </div>
                </div>
            </div>
        </div>
    </footer>
  )
}

export default Footer