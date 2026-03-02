"use client";
import Image from "next/image";
import { RiLinkedinFill } from "react-icons/ri";
import { PiGithubLogoFill } from "react-icons/pi";
import { IoIosMail } from "react-icons/io";
import { IoDocumentText } from "react-icons/io5";
import Link from "next/link";
import bgImg from "../public/hero/me.png";

const Hero = () => {
  const handleDownloadResume = () => {
    const resumeUrl = "/resume/Umaira_Fatima_Resume.pdf";
    window.open(resumeUrl, "_blank");
  };
  return (
    <main className="min-h-[calc(100svh-5.03rem)] md:flex-row flex flex-col-reverse justify-center items-start gap-10 pt-16">
      {/* Left Section */}
      <section className=" max-w-3xl min-h-xl p-4 flex flex-col gap-3 m-4">
        <p className="lg:text-3xl text-2xl font-medium">👋 Hi, I am</p>
        <h1 className="lg:text-5xl text-4xl font-bold text-emerald-700">
          Umaira Fatima
        </h1>
        <h2 className="lg:text-4xl text-3xl font-medium">
          A Mern Stack Developer
        </h2>
        <p className="lg:text-2xl text-lg text-gray-600">
          I&apos;m a passionate mern stack developer with experience in building
          modern web applications.<br /> I work mainly with JavaScript, React, Node.js, Express.js and MongoDB.
        </p>

        <p className="lg:text-2xl text-lg text-gray-600">
          I also have a good understanding of Tailwind CSS to build
          clean and responsive user interfaces.<br /> I enjoy turning ideas into
          real-world web solutions that are fast, secure, and easy to use.
        </p>

        <section className="flex flex-col gap-6">
          {/* Social Media Icons */}
          <section className="flex items-center gap-4 mt-3">
            {/* Linkedin */}
            <a
              href="https://linkedin.com/in/umaira-fatima-592a10352"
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

            {/* Email */}

            <a
              href="mailto:umairafatima897@gmail.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Send me an email"
            >
              <IoIosMail className="bg-white transform hover:-translate-y-1.5 w-12 h-12 rounded-xl duration-500 text-black  hover:bg-black p-1.5 hover:text-white" />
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

            <button
              className="flex items-center px-3 py-2 bg-red-700 hover:bg-red-800 rounded-md text-white outline-none focus:ring-1 shadow-lg transform active:scale-y-90 transition-transform"
              onClick={handleDownloadResume}
              aria-label="Resume Download Button"
            >
              <IoDocumentText size={22} />
              <span className="ml-1.5 md:text-lg">Resume</span>
            </button>
          </section>
        </section>
      </section>

      {/* Right Section */}
<section className="lg:max-w-lg p-4 max-lg:hidden flex justify-center items-center">
  <div style={{
    width: "420px",
    height: "420px",
    position: "relative",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  }}>
    <style>{`
      @keyframes blobShape {
        0%   { border-radius: 60% 40% 55% 45% / 50% 60% 40% 50%; }
        25%  { border-radius: 45% 55% 40% 60% / 55% 45% 60% 40%; }
        50%  { border-radius: 55% 45% 65% 35% / 40% 60% 45% 55%; }
        75%  { border-radius: 40% 60% 50% 50% / 60% 40% 55% 45%; }
        100% { border-radius: 60% 40% 55% 45% / 50% 60% 40% 50%; }
      }
      .blob-image {
        animation: blobShape 7s ease-in-out infinite;
        width: 380px;
        height: 380px;
        overflow: hidden;
        border: 3px solid #ffcccc;
      }
      .blob-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: top;
      }
    `}</style>

    <div className="blob-image">
      <Image
        src={bgImg}
        alt="Umaira Fatima"
        className="w-full h-full object-cover object-top"
        priority
      />
    </div>
  </div>
</section>

    </main>
  );
};
export default Hero;
