import AppRouter from './routing/main';
import './gistex-demo.css';
import { SidebarProvider } from './context/SidebarContext';

function App() {
  return (
    <div className="gistex-rfid-root w-full h-full">
      <SidebarProvider>
        <AppRouter />
      </SidebarProvider>
    </div>
  );
}

export default App;
