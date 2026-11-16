import React from 'react'
import {motion} from "motion/react"
import {GiArtificialHive} from "react-icons/gi"
import {FiSidebar} from "react-icons/fi"
function Sidebar({user, onNewInterview, onLogout, sidebarOpen, setSidebarOpen, mobileOpen, setMobileOpen}) {
  const inner = <div className='flex flex-col h-full'>
    <div className={`px-3 h-13 border-b border-black/8 shrink-0 flex items-center
      ${sidebarOpen?"justify-between":"justify-center"}`}>

        {sidebarOpen && (
          <div className='flex items-center gap-2.5'>
            <div className='w-7 h-7 rounded-lg bg-[#000000] flex items-center justify-center
            shrink-0 shadow-[0_4px_14px_rgba(0,0,0,0.25)]'>
              <GiArtificialHive size={19} color="white"/></div>
            <motion.span 
            initial={{opacity:0,x:-6}}
            animate={{opacity:1,x:0}}
            transition={{duration:0.15}}
            className='text-sm font-extrabold tracking-tight text-[#0A0A0A] whitespace-nowrap'>NailedIt AI</motion.span>
            </div>
        )}

        <div className='flex items-center'>
          <motion.button 
          whileHover={{scale:1.1}}
          whileTap={{scale:0.95}}
          onClick = {()=>setSidebarOpen(!sidebarOpen)}
          className='hidden md:flex text-black/30 
          hover:text-[#0A0A0A] transition-colors shrink-0'>
            <FiSidebar size={15}/>
          </motion.button>

          <motion.button 
          whileHover={{scale:1.1}}
          whileTap={{scale:0.95}}
          onClick = {()=>setMobileOpen(!setMobileOpen)}
          className='md:hidden text-black/30 
          hover:text-[#0A0A0A] transition-colors shrink-0'>
            <FiSidebar size={15}/>
          </motion.button>
        </div>

    </div>
  </div>
  
  
  
  return (
   <motion.aside
   animate={{width: sidebarOpen ? 260 : 72}}
   transition={{duration: 0.25, ease: 'easeInOut'}}

    className='hidden md:flex fixed top-0 left-0 h-screen bg-white border-r border-black/8 flex-col
   z-40 overflow-hidden'>

    {inner}
   



   </motion.aside>
  )
}

export default Sidebar
