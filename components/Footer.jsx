import Link from "next/link";
import { FaLinkedin, FaGithub, FaHeart } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";

const Footer = () => {
  const social = [
    {
      id: 1,
      name: "LinkedIn",
      link: "https://linkedin.com/in/umaira-fatima-592a10352",
      icon: <FaLinkedin />,
    },
    {
      id: 2,
      name: "GitHub",
      link: "https://github.com/umairafatima92",
      icon: <FaGithub />,
    },
    {
      id: 3,
      name: "Email",
      link: "mailto:umairafatima897@gmail.com", 
      icon: <IoIosMail />,
    },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="p-2 lg:p-4 bg-center bg-cover"
      style={{ backgroundImage: "url('/footer/wave.svg')" }}
    >
      <section className="w-full lg:p-4 p-2 flex flex-col items-center gap-6">
        
        {/* Social Media */}
        <section className="p-2 w-full flex flex-col items-center">
          <span className="font-semibold text-lg">Connect With Me</span>
          <section className="p-2 flex flex-wrap justify-center gap-6 text-gray-800 text-xl">
            {social.map((e) => (
              <span key={e.id}>
                <Link
                  href={e.link}
                  className="flex items-center gap-2 hover:text-gray-600 transition duration-300"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {e.icon} {e.name}
                </Link>
              </span>
            ))}
          </section>
        </section>
      </section>

      
      <section className="text-center mt-4">
        <p className="flex justify-center items-center gap-2 text-black">
          Made with <FaHeart className="text-red-500" /> by 
          <span className="font-semibold">Umaira Fatima</span>
        </p>
      </section>

      {/* Copyright */}
      <section className="p-2 text-center">
        <p>
          &copy; {currentYear}{" "}
          <span className="text-black font-semibold underline">
            Umaira Fatima
          </span>
          . All rights reserved.
        </p>
      </section>
    </footer>
  );
};

export default Footer;