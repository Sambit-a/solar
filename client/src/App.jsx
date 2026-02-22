import Navbar from "./assets/Navbar";
import AppRoutes from "./routes/AppRoute";

function App() {
  return (
    <>
      <Navbar />
      <div className="pt-20">
        <AppRoutes />
      </div>
    </>
  );
}

export default App;
