// import "./assets/global.css";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Dashboard from "./components/layout/Dashboard";
import UserGateway from "./components/UserGateway";

function App() {
  return (
    <>
      <Navbar />
      <Dashboard />
      <UserGateway />
      <Footer />
    </>
  );
}

export default App;