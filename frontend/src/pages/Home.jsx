import { motion } from "motion/react"
import { GiArtificialHive } from "react-icons/gi"
import { FaArrowRight } from "react-icons/fa6"
import { useClerk } from "@clerk/react"
import  Dashboard from "../assets/dashboard.png"
import { FiFileText, FiMic, FiBarChart2, FiMap } from "react-icons/fi"
export default function Home({ setUser }) {
  const { openSignIn } = useClerk()

  return (
    <div className="bg-white text-[#0A0A0A] font-sans min-h-screen overflow-x-hidden  ">
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between px-5 bg-white/70
        backdrop-blur-xl border-b border-black/5">

        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#0A0A0A] flex
              items-center justify-center shadow-[0_4px_14px_rgba(0,0,0,0.18)]">
            <GiArtificialHive size={17} color="white" />
          </div>
          <span className="font-extrabold text-2xl tracking-tight text-[#0A0A0A] ">NailedIt AI</span>
        </div>

        <motion.button onClick={() => openSignIn()}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="bg-[#0A0A0A]/80 backdrop-blur-2xl 
            text-white  font-semibold border border-white/10 rounded-md px-3 py-1.5
            text-xs cursor-pointer transition-all hover:border-wite/20 shadow-[0_8px_24px_rgba(0,0,0,0.225)]">

          Log In <FaArrowRight size={12} className="inline-block ml-1" />
        </motion.button>
      </motion.nav>

      {/* main area */}
      <section className="relative pt-25 pb-14 overflow-hidden bg-[#F8F9FA]">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2
          w-150 h-150 rounded-full bg-black/4 blur-[90px] pointer-events-none "/>

        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="inline-flex items-center px-3 py-1.5
            rounded-full border border-black/15 bg-black/5 text-black/70 text-xs font-medium mb-4">
            Multi-Agent Interview Platform

          </motion.div>

          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#0A0A0A] leading-[1.1] 
            tracking-tight mb-4 [text-shadow:0_4px_24px_rgba(0,0,0,0.12)]">
            Job Interviews <br />
            <span className="text-[#0A0A0A]/30">Don't have to suck</span>
            <br />Anymore!
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="text-black/45 text-sm leading-relaxed max-w-md mx-auto mb-6
            [text-shadow:0_2px_10px_rgba(0,0,0,0.06)]">
            NailedIt AI is a multi-agent interview platform that helps you 
            prepare for job interviews by simulating real-life scenarios with AI agents.

          </motion.p>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="flex flex-wrap justify-center gap-3">
            <motion.button 

            onClick={() => openSignIn()}
            whileHover={{ scale: 1.04 , boxShadow: "0 0 36px rgba(0, 0, 0, 0.18)"}}
            whileTap={{ scale: 0.96 }}
              className="relative overflow-hidden bg-[#0A0A0A]/80 backdrop-blur-2xl text-white font-bold rounded-lg px-5 py-2.5
              text-xs border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)] transition-all hover:border-white/20 ">
              Get Started
              <span className="absolute
              inset-0 bg-linear-to-br from-white/1 via-transparent to-transparent pointer-events-none rounded-lg"/>
            </motion.button>
          </motion.div>

        </div>

        <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        whileHover={{ scale: 1.02, y:-10}}
         className="mt-10 rounded-lg overflow-hidden shadow-[0_0_60px_rgba(0,0,0,0.06)] max-w-2xl mx-auto">
          <img src={Dashboard} alt="NailedIt AI Landing" className="w-full h-auto object-cover bloxk"/>

        </motion.div>

      </section>


      {/* Agents */}

      <section className="py-16 bg-[#F8F9FA]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-10">
          <div className="inline-flex items-center px-3 py-1.5 rounded-full border
          border-black/15 bg-black/5 text-black/70 text-xs font-medium mb-4">AI Powered Agents</div>
          <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-[#0A0A0A] [text-shadow:0_4px_20px_rgba(0,0,0,0.1)]"> 
            Specialized Agents For<span className="block text-black/30">
            Every Interview Stage</span>

          </h2>
          <p className="text-black/40 text-sm max-w-2xl mx-auto mt-4 leading-relaxed">
          NailedIt AI combines multiple AI agents that work together to help you build your resume, practice interviews
          , receive detailed feedback, & follow a personalized roadmap to land your dream job.</p>
          </div>

          <div className="grid  md:grid-cols-4 lg:grid-cols-4 gap-4">
            {
              [
                {icon:<FiFileText/>,
                  title:"Resume Agent",
                  desc:"Create ATS-friendly reumes, improve profile strength, and get personalized resume feedback."
                },
                {icon:<FiMic/>,
                  title:"Interview Agent",
                  desc:"Simulate real interviews with AI agents, practice answering questions, and receive feedback."
                },
                {
                  icon:<FiBarChart2/>,
                  title:"Feedback Agent",
                  desc:"Receive detailed feedback on your performance, including strengths, weaknesses, and areas for improvement."

                },
                {
                  icon:<FiMap/>,
                  title:"Roadmap Agent",
                  desc:"Get a personalized roadmap to land your dream job, including recommended resources and next steps."
                }
              ].map((agent, index)=>(
                <motion.div key={index}
                initial={{ y: 24, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.08 * index }}
                whileHover={{ scale: 1.02, y:-10}}
                 className="group relative overflow-hidden bg-[#0A0A0A]/80
                 backdrop-blur-2xl border border-white/10 rounded-2xl p-5 shadow-[0_8px_32px_rgba(0,0,0,0.25)] hover:border-white/20 transition-all">
                  <div className="absolute inset-0 bg-linear-to-br from-white/8 via-transparent to-transparent pointer-events-none"/>


                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"/>

                  <div className="relative">
                    <div className="w-11 h-11 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 
                    flex items-center justify-center text-white text-lg mb-4 shadow-inner">{agent.icon}</div>
                    <h2 className="text-base font-bold mb-2 text-white">{agent.title}</h2>
                    <p className="text-white/45 text-xs leading leading-relaxed">{agent.desc}</p>
                  </div>
                </motion.div>
              ))
            }
          </div>
        </div>

      </section>

      <footer className="border-t border-black/7 py-6 text-center bg-white">
            <div className="flex items-center justify-center gap-2 b-1.5">
              <div className="w-5 h-5 rounded-md bg-[#0A0A0A] flex items-center justify-center ">
                <GiArtificialHive size={11} color="white" />

            </div>
            <span className="font-bold text-xs text-[#0A0A0A]/70 ">NailedIt AI</span>
            </div>
            <div className="text-black/50 text-xs">
              &copy; {new Date().getFullYear()} NailedIt AI - All rights reserved
            </div>
      
      </footer>
      




    </div>
  )
}