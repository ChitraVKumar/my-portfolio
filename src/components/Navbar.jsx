import logo from "../assets/Mono.png";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 mb-20 flex items-center justify-between py-6">
        <div className="flex flex-shrink-0 items-center">
            <img className="hover:scale-110 transition-transform duration-200 mx-2 w-20" src={logo} alt="logo" />
        </div>
        <div className="m-8 flex items-center justify-center gap-4 text-3xl">
          <a 
              href="https://www.linkedin.com/in/codewithchitra/" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
          <FaLinkedin className="hover:scale-110 transition-transform duration-200 text-blue-500 " />
          </a>
          <a 
              href="https://github.com/ChitraVKumar" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="GitHub"
          >
          <FaGithub className="hover:scale-110 transition-transform duration-200 text-gray-500" />
          </a>

        </div>
    </nav>
  );
};

export default Navbar;
