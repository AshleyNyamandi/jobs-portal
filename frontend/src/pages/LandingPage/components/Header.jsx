import { Link } from "react-router"
import { Briefcase } from "lucide-react"
import { motion } from "framer-motion"

const Header = () => {
  const isAuthenticated = true
  const user = { fullName: "Ashley", role: "employer" }

  return (
    <motion.header
      initial={{opacity:0, y:-20}}
      animate={{opacity: 1, y:0}}
      transition={{duration: 0.6}}
      className="fixed top-0 left-0 right-0 backdrop-blur-sm z-50 border-b border-gray-100"
    >
      <div className='container mx-auto px-2 md:px-4'>
          <div className='flex justify-between items-center h-16'>
              {/* logo */}
              <div className='flex items-center space-x-3'>
                  <div className='w-8 h-8 bg-linear-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center' >
                    <Briefcase className='w-5 h-5 text-white'/>
                  </div>
                  <span className='text-xl font-bold text-gray-900'>JobPortal</span>
              </div>

              {/* Navigation links - hidden on mobile */}
              <nav className='hidden md:flex items-center space-x-8'>
                  <Link
                     className='text-gray-600 hover:text-gray-900 transition-colors font-medium'
                     to="/find-jobs"
                  >
                    Find Jobs
                  </Link>
                  <Link
                    className='text-gray-600 hover:text-gray-900 transition-colors font-medium'
                    to={isAuthenticated && user?.role === "employer" 
                      ? "/employer-dashboard" 
                      : "/login"
                    }
                  >
                    For Employers
                  </Link>
              </nav>
              {/* Auth Buttons */}
              <div>
                    {
                      isAuthenticated ? (
                        <div className='flex items-center space-x-3'>
                          <span className='text-gray-700 hidden sm:inline'>Welcome, {user?.fullName}</span>
                          <Link
                          className='bg-linear-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-colors duration-300 shadow-sm ease-in-out hover:shadow-md'
                            to={
                              user?.role ==="employer"
                              ? "/employer-dashboard"
                              : "/find-jobs"
                            }
                          >
                            Dashboard
                          </Link>
                        </div>
                      ): (
                        <div className='flex items-center space-x-3'>
                          <Link to="/login" className='text-gray-600 hover:text-gray-900 font-medium px-4 py-2 rounded-lg hover:bg-gray-500'>Login</Link>
                          <Link to="/signup" className='bg-linear-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 duration-300 shadow-sm ease-in-out hover:shadow-md'>Sign up</Link>
                        </div>
                      )
                    }

              </div>

          </div>
      </div>
    </motion.header>
  )
}




export default Header