import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Sun, LogOut, Cpu } from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
  try {
    await axios.post("http://localhost:5000/api/auth/logout", {}, { withCredentials: true });
  } catch (error) {
    console.warn("Server logout error:", error);
  } finally {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    sessionStorage.removeItem("authenticated");
    navigate("/login", { replace: true });
  }
};


  return (
    <nav className="fixed top-0 w-full bg-gradient-to-r from-white-900 via-white-800 to-white-900 backdrop-blur-md z-50 border-b border-slate-700 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Left Logo */}
        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigate("/home")}>
          <Sun className="w-8 h-8 text-yellow-400 animate-pulse" />
          <span className="text-2xl font-extrabold bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent">
            SolarMonitor
          </span>
        </div>

        {/* Center Navigation */}
        <div className="hidden md:flex space-x-6 text-lg">
          <button
            onClick={() => navigate("/dashboard")}
            className="hover:text-yellow-400 transition"
          >
            Metrics
          </button>
         
          <button
            onClick={() => navigate("/suggestion")}
            className="hover:text-yellow-400 transition"
          >
            Analytics
          </button>
        </div>

        {/* Right Buttons */}
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate("/aibot")}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-semibold transition"
          >
            <Cpu className="w-5 h-5" />
            AI Bot Dashboard
          </button>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-White-500 hover:bg-white-800 transition text-sm font-medium"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
