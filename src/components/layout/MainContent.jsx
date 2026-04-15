
import AdminPanel from "../AdminPanel";

export function MainContent({ userName = "Alex" }) {
  const currentYear = new Date().getFullYear();

  return (
    <main className="main-content">
      <h1 className="main-title">Current Year: {currentYear}</h1>
      {/* <p className="main-subtitle">Admin Panel - Welcome {userName}</p> */}
      <AdminPanel />
    </main>
  );
}