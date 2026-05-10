import { useState, useEffect } from "react";
import { LandingPage } from "./pages/LandingPage";
import { AuthPage } from "./pages/AuthPage";
import { Dashboard } from "./pages/Dashboard";
import { Toaster } from "./components/ui/sonner";

function App() {
  const [user, setUser] = useState<{ phone: string } | null>(null);
  const [currentPage, setCurrentPage] = useState<"landing" | "auth" | "dashboard">("landing");

  // Simple session persistence for demo
  useEffect(() => {
    const savedUser = localStorage.getItem("telecom_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setCurrentPage("dashboard");
    }
  }, []);

  const handleLogin = (phone: string) => {
    const newUser = { phone };
    setUser(newUser);
    localStorage.setItem("telecom_user", JSON.stringify(newUser));
    setCurrentPage("dashboard");
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("telecom_user");
    setCurrentPage("landing");
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      {currentPage === "landing" && (
        <LandingPage onGetStarted={() => setCurrentPage("auth")} />
      )}
      {currentPage === "auth" && (
        <AuthPage 
          onBack={() => setCurrentPage("landing")} 
          onSuccess={handleLogin} 
        />
      )}
      {currentPage === "dashboard" && user && (
        <Dashboard user={user} onLogout={handleLogout} />
      )}
      <Toaster position="top-center" expand={true} richColors />
    </div>
  );
}

export default App;