import React from "react";
import{Link} from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-slate-800 p-4 text-white h-15">
      <div className="flex justify-around ">
        <Link to="/">
        <div className="logo flex gap-0.5 hover:font-bold duration-75">
            
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 120 120"
            role="img"
            aria-label="PassOp icon"
            fill="none"
            className="h-8 mt-[-4px]"
          >
            <path
              d="M60 8c-4 0-8 1.3-11.2 3.8L32 24C25 29.2 20.8 37.6 20.8 46.6V62c0 23.2 14.2 44.4 36 52.3l3.2 1.2 3.2-1.2c21.8-7.9 36-29.1 36-52.3V46.6C99.2 37.6 95 29.2 88 24L71.2 11.8C68 9.3 64 8 60 8Z"
              stroke="currentColor"
              strokeWidth="6"
            />
            <circle cx="60" cy="52" r="10" fill="currentColor" />
            <rect
              x="57"
              y="62"
              width="6"
              height="18"
              rx="3"
              fill="currentColor"
            />
          </svg>

          <span className="cursor-pointer">PassOp</span>
        </div>
          </Link>
        <div>
          <ul className="flex gap-6">
            <li className="focus:outline-none">
              <Link to="/"><button className="flex justify-center items-center w-15 h-8 cursor-pointer hover:transition-all hover:font-extrabold duration-75 font-bold">Home</button></Link>
            </li>
            <li className="focus:outline-none">
                <Link to="/Login"><button className="flex justify-center font-bold items-center cursor-pointer hover:transition-all hover:font-extrabold duration-75 rounded-3xl bg-white text-black w-15 h-8 p-0.5">Login</button></Link>
            </li>
            <li className="focus:outline-none">
              <Link to="/Signup"><button className="flex justify-center items-center cursor-pointer font-bold hover:transition-all hover:font-extrabold duration-75 rounded-3xl bg-white text-black w-17 h-8 p-0.5">Signup</button></Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
