import { Link } from "react-router-dom"
const Navbar = () => {
  return (
    <nav className="flex justify-between md:px-25 px-10 py-2 bg-violet-400 items-center max-[500px]:px-5">
        <div className="font-bold text-lg">
          <span className="text-green-900">&lt;</span>
          <span>Pass</span>
          <span className="text-green-900">OP/&gt;</span>
        </div>
        <ul className="flex sm:gap-7 gap-3 text-sm items-center font-semibold">
            <li><Link to="/" className="hover:font-bold">Home</Link></li>
            <li><Link to="/about" className="hover:font-bold">About</Link></li>
            <li><Link to="/contact" className="hover:font-bold">Contact</Link></li>
        </ul>
    </nav>
  )
}

export default Navbar
