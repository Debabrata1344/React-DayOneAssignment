import { Sidebar } from "./Sidebar";
import { MainContent } from "./MainContent";
import { StatusFooter } from "./StatusFooter";

export default function Dashboard() {
  return (
  <div style={{ display: 'flex', width: '100%', flexDirection: 'column' }}>
    {/* Sidebar + Main */}
    <div style={{ display: 'flex', width: '100%', flexDirection: 'row' }}>
      <Sidebar />
      <MainContent />
    </div>

    {/* Status Footer */}
    <StatusFooter />
  </div>
);

}