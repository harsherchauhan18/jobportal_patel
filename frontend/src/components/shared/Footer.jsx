import React from 'react'

import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white text-gray-700 py-6 mt-10">
      <div className="container mx-auto flex flex-col items-center justify-between space-y-4 md:flex-row md:space-y-0 px-6">
        <p className="text-sm">&copy; {new Date().getFullYear()} Street Bites. All rights reserved.</p>
        <div className="flex space-x-4">
          <a href="#" className="text-gray-400 hover:text-white transition" aria-label="Facebook">
            <FaFacebookF size={20} />
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition" aria-label="Instagram">
            <FaInstagram size={20} />
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition" aria-label="Twitter">
            <FaTwitter size={20} />
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition" aria-label="LinkedIn">
            <FaLinkedinIn size={20} />
          </a>
        </div>
      </div>
    </footer>
  )
}


// const Footer = () => {
//   return (
//     <footer className='border-t border-t-gray-200 py-8'>
//       <div className="container mx-auto px-4">
//         <div className='flex flex-col md:flex-row justify-between items-center'>
//           <div className='mb-4 md:mb-0'>
//             <h2 className='text-xl font-bold'>Job Hunt</h2>
//             <p className='text-sm'>@ 2024 Your Company. All rights reserved</p>
//           </div>

//           <div className='flex space-x-4 mt-4 md:mt-0'>
//             <a href="https://facebook.com" className='hover:text_gray_400' aria-label="Facebook">
//             <svg className='w-6 h-6' fill="currentColor" viewBox="0 0 24 24"><path d=""></path></svg>
//             </a>
//             <a href="https://twitter.com" className='hover:text_gray_400' aria-label="Twitter">
//             <svg className='w-6 h-6' fill="currentColor" viewBox="0 0 24 24"><path d=""></path></svg>
//             </a>
//             <a href="https://linkedin.com" className='hover:text_gray_400' aria-label="LinkedIn">
//             <svg className='w-6 h-6' fill="currentColor" viewBox="0 0 24 24"><path d=""></path></svg>
//             </a>

//           </div>
//         </div>
//       </div>
//     </footer>
//   )
// }

export default Footer