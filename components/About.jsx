import { FaInstagram, FaReact } from "react-icons/fa";
import { RiJavascriptFill, RiLinkedinFill } from "react-icons/ri";
import { FaNodeJs } from "react-icons/fa";
import { IoLogoCss3 } from "react-icons/io5";
import { SiExpress } from "react-icons/si";
import { SiMongodb } from "react-icons/si";
import { PiGithubLogoFill } from "react-icons/pi";
import { FaXTwitter } from "react-icons/fa6";
import { IoIosMail } from "react-icons/io";
import Link from "next/link";

import React from "react";

const frontendSkills = [
  { icon: <RiJavascriptFill size={50} className="text-yellow-500" />, label: "Javascript" },
  { icon: <FaReact size={50} className="text-sky-500" />, label: "React JS" },


  { icon: <IoLogoCss3 size={50} className="text-blue-500" />, label: "CSS" },
];

const backendSkills = [
  { icon: <FaNodeJs size={45} className="text-green-500" />, label: "Node Js" },
  { icon: <SiMongodb size={45} className="text-green-500" />, label: "MongoDB" },
  { icon: <SiExpress size={45} className="text-black" />, label: "Express JS" },


];

const About = React.memo(function About() {
  return (
    <main
      className="min-h-[calc(100svh-5.03rem)] lg:p-6 p-1 justify-between items-center"
      id="about"
    >
      <section className="flex items-center gap-4 pt-3">
        <hr className="h-1 w-12 bg-gray-600 rounded-full" />
        <p className="text-xl lg:text-2xl font-medium">
          {" "}
          &lt;About Me &nbsp;/&gt;
        </p>
      </section>

      <section className="flex flex-col-reverse lg:flex-row lg:p-6 p-4 gap-6 mt-6">
        {/* left Section */}
        <section className="w-full p-2 rounded-xl py-6 lg:py-0.5 shadow-sm flex  flex-col max-md:gap-6 card lg:p-4">
          <section className="flex items-center gap-4 h-1/5 ">
            <hr className="h-1 w-16 bg-gray-600 rounded-full" />
            <p className="text-xl lg:text-2xl font-medium">
              &lt;My Skills &nbsp;/&gt;
            </p>
          </section>
          {/* <section className="text-xl font-semibold p-2">Frontend</section> */}
          <section className="p-2 flex gap-6 justify-center flex-wrap text-lg">
            {frontendSkills.map((skill, idx) => (
              <div key={skill.label} className="flex justify-center items-center flex-col">
                {skill.icon}
                {skill.label}
              </div>
            ))}
          </section>
          {/* <section className="text-xl font-semibold p-2">Backend</section> */}
          <section className="p-2 flex gap-6 justify-center flex-wrap text-lg">
            {backendSkills.map((skill, idx) => (
              <div key={skill.label} className="flex justify-center items-center flex-col">
                {skill.icon}
                {skill.label}
              </div>
            ))}
          </section>
        </section>

        {/* Right Section */}
        <section className="w-full p-3 flex flex-col justify-start gap-4 text-xl rounded-xl py-6 shadow-sm lg:p-6 card">
          <section className="flex items-center gap-4 ">
            <hr className="h-1 w-16 bg-gray-700 rounded-full" />
            <p className=" font-medium text-xl lg:text-2xl">
              &lt;More about Me &nbsp;/&gt;
            </p>
          </section>
          <p className="lg:text-xl text-lg text-gray-700 font-normal">
            I&apos;m currently in my 6th semester pursuing a Bachelor's degree in Computer Science.<br />
            <br /> Through my coursework, I&apos;ve gained hands-on experience in core areas like Object-Oriented Programming (OOP), Data Structures & Algorithms (DSA),and Database Management Systems (DBMS).
          </p>
          <p className="lg:text-xl text-lg text-gray-700 font-normal">
            Alongside my academic journey, I specialize in full-stack web development using the MERN stack — building scalable and maintainable applications from frontend to backend. <br />
           <br /> I&apos;m passionate about writing clean, efficient code and solving real-world problems through technology.
          </p>


          <section className="flex max-md:flex-col gap-6 md:items-center">
            {/* Social Media Icons */}
            <section className="flex items-center gap-4 mt-3">
              {/* Linkedin */}
              <a
                href="https://www.linkedin.com/in/umaira-fatima-592a10352"
                target="_blank"
                rel="noreferrer"
                aria-label="Goto my linkedin profile"
              >
                <RiLinkedinFill className="bg-white transform hover:-translate-y-1.5 w-12 h-12 rounded-xl duration-500 text-blue-500 hover:bg-blue-500 p-1.5 hover:text-white" />
              </a>
              {/* Github */}
              <a
                href="https://github.com/umairafatima92"
                target="_blank"
                rel="noreferrer"
                aria-label="Goto my github profile"
              >
                <PiGithubLogoFill className="bg-white transform hover:-translate-y-1.5 w-12 h-12 rounded-xl duration-500 text-black  hover:bg-black p-1.5 hover:text-white" />
              </a>
              
              {/* Instagram */}
              <a
                href="https://instagram.com/umairafatima29"
                target="_blank"
                rel="noreferrer"
                aria-label="Goto my instagram profile"
              >
                <FaInstagram className="bg-white transform hover:-translate-y-1.5 w-12 h-12 rounded-xl duration-500 text-pink-500 hover:bg-pink-500 p-1.5 hover:text-white" />
              </a>
            </section>
            {/* Buttons */}
            <section className="flex gap-4">
              <Link href="mailto:umairafatima897@gmail.com">
                <button
                  className="flex items-center px-3 py-2 bg-emerald-700 hover:bg-emerald-800  rounded-md text-white outline-none focus:ring-1 shadow-lg transform active:scale-y-90 transition-transform"
                  aria-label="Contact Button"
                >
                  <IoIosMail size={24} />
                  <span className="ml-1.5 md:text-lg">Contact</span>
                </button>
              </Link>
            </section>
          </section>
        </section>
      </section>
    </main>
  );
});
export default About;
