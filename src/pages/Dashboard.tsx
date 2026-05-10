import { useState, useEffect } from "react";
import { 
  LogOut, 
  Wifi, 
  PhoneCall, 
  Zap, 
  History, 
  CreditCard, 
  LayoutDashboard,
  Search,
  Bell,
  UserPlus,
  ArrowRight,
  ShieldCheck,
  Settings
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BundleSection } from "@/components/BundleSection";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";

interface DashboardProps {
  user: { phone: string };
  onLogout: () => void;
}

export function Dashboard({ user, onLogout }: DashboardProps) {
  const [activeTab, setActiveTab] = useState("data");
  const [isAgent, setIsAgent] = useState(false);
  const [isAgentMode, setIsAgentMode] = useState(false);

  useEffect(() => {
    const agentStatus = localStorage.getItem(`is_agent_${user.phone}`);
    if (agentStatus === "true") {
      setIsAgent(true);
    }
  }, [user.phone]);

  const handleTransaction = (item: string, price: number) => {
    toast.success(`Transaction successful: ${item} has been added to ${user.phone}. Paid: GHS ${price}`);
  };

  const handleBecomeAgent = () => {
    setIsAgent(true);
    localStorage.setItem(`is_agent_${user.phone}`, "true");
    toast.success("Congratulations! You are now a Maxwell gh Agent.", {
      description: "You can now set your own prices and get agent discounts."
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col md:flex-row">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex w-64 flex-col bg-white dark:bg-slate-900 border-r border-border h-screen sticky top-0">
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-2 font-bold text-xl text-primary">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
              <Zap className="h-5 w-5 fill-current" />
            </div>
            Maxwell gh
          </div>
        </div>
        <nav className="flex-grow p-4 space-y-2">
          <Button variant="ghost" className={`w-full justify-start ${activeTab === "data" ? "text-primary bg-primary/10" : ""}`} onClick={() => setActiveTab("data")}>
            <LayoutDashboard className="mr-3 h-4 w-4" /> Dashboard
          </Button>
          <Button variant="ghost" className="w-full justify-start">
            <History className="mr-3 h-4 w-4" /> History
          </Button>
          <Button variant="ghost" className="w-full justify-start">
            <CreditCard className="mr-3 h-4 w-4" /> Wallet
          </Button>
          {isAgent && (
            <Button 
              variant="ghost" 
              className={`w-full justify-start ${isAgentMode ? "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400" : ""}`}
              onClick={() => setIsAgentMode(!isAgentMode)}
            >
              <Settings className="mr-3 h-4 w-4" /> {isAgentMode ? "Normal Mode" : "Agent Mode"}
            </Button>
          )}
        </nav>
        <div className="p-4 border-t border-border space-y-2">
          {!isAgent && (
            <Button variant="outline" className="w-full justify-start border-primary text-primary hover:bg-primary/5" onClick={handleBecomeAgent}>
              <UserPlus className="mr-3 h-4 w-4" /> Become Agent
            </Button>
          )}
          <Button variant="ghost" className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10" onClick={onLogout}>
            <LogOut className="mr-3 h-4 w-4" /> Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-4 md:p-8">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold">Welcome, {user.phone}</h2>
              {isAgent && <Badge className="bg-green-500 hover:bg-green-600 border-none">AGENT</Badge>}
            </div>
            <p className="text-muted-foreground">Select a service to get started.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search bundles..." className="pl-10 w-64 bg-white dark:bg-slate-900" />
            </div>
            <Button variant="outline" size="icon" className="relative">
              <Bell className="h-4 w-4" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full"></span>
            </Button>
            <div className="md:hidden">
              <Button variant="ghost" size="icon" onClick={onLogout}>
                <LogOut className="h-4 w-4 text-destructive" />
              </Button>
            </div>
          </div>
        </header>

        {/* Agent Announcement */}
        {!isAgent && (
          <Card className="mb-8 border-primary bg-primary/5 overflow-hidden group">
            <CardContent className="p-0">
              <div className="flex flex-col md:flex-row">
                <div className="p-6 flex-grow">
                  <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5 text-primary" /> 
                    Start earning as a Maxwell gh Agent
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Become an agent today and get exclusive discounts on all data bundles. You can also set your own prices for customers!
                  </p>
                  <Button onClick={handleBecomeAgent} className="rounded-full">
                    Upgrade to Agent Account <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
                <div className="hidden md:block w-48 bg-primary/10 flex items-center justify-center">
                  <UserPlus className="h-24 w-24 text-primary opacity-20 group-hover:scale-110 transition-transform" />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card className="bg-primary text-primary-foreground border-none shadow-lg overflow-hidden relative">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium opacity-80">Wallet Balance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">GHS 250.00</div>
              <p className="text-xs mt-1 opacity-70">Available for purchases</p>
            </CardContent>
            <div className="absolute top-0 right-0 p-4">
              <CreditCard className="h-12 w-12 opacity-10" />
            </div>
          </Card>
          <Card className="bg-white dark:bg-slate-900 border-border shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Transactions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">24</div>
              <p className="text-xs mt-1 text-green-500">+3 from yesterday</p>
            </CardContent>
          </Card>
          <Card className="bg-white dark:bg-slate-900 border-border shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Airtime</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">GHS 42.10</div>
              <p className="text-xs mt-1 text-green-500">Ready to use</p>
            </CardContent>
          </Card>
        </div>

        {/* Service Tabs */}
        <Card className="bg-white dark:bg-slate-900 border-border shadow-sm overflow-hidden">
          <CardHeader className="border-b bg-muted/20 pb-0">
            <div className="flex items-center justify-between mb-2">
              <div>
                <CardTitle>Bundles & Services</CardTitle>
                <CardDescription>
                  {isAgentMode ? "Agent Mode: Set your selling prices and buy with discount." : "Select a bundle to purchase."}
                </CardDescription>
              </div>
              {isAgent && (
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">Agent Mode</span>
                  <div 
                    className={`w-10 h-5 rounded-full p-1 cursor-pointer transition-colors ${isAgentMode ? "bg-green-500" : "bg-slate-300"}`}
                    onClick={() => setIsAgentMode(!isAgentMode)}
                  >
                    <div className={`w-3 h-3 bg-white rounded-full transition-transform ${isAgentMode ? "translate-x-5" : ""}`} />
                  </div>
                </div>
              )}
            </div>
            <Tabs value={activeTab} className="w-full" onValueChange={setActiveTab}>
              <TabsList className="bg-transparent border-b-0 h-auto p-0 gap-8">
                <TabsTrigger 
                  value="data" 
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-0 py-3 flex items-center gap-2"
                >
                  <Wifi className="h-4 w-4" /> Data
                </TabsTrigger>
                <TabsTrigger 
                  value="airtime" 
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-0 py-3 flex items-center gap-2"
                >
                  <PhoneCall className="h-4 w-4" /> Airtime
                </TabsTrigger>
                <TabsTrigger 
                  value="mashup" 
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-0 py-3 flex items-center gap-2"
                >
                  <Zap className="h-4 w-4" /> Mashup
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>
          <CardContent className="p-6">
            <Tabs value={activeTab} className="w-full">
              <TabsContent value="data" className="mt-0">
                <BundleSection type="data" onSelect={handleTransaction} isAgentMode={isAgentMode} />
              </TabsContent>
              <TabsContent value="airtime" className="mt-0">
                <BundleSection type="airtime" onSelect={handleTransaction} isAgentMode={isAgentMode} />
              </TabsContent>
              <TabsContent value="mashup" className="mt-0">
                <BundleSection type="mashup" onSelect={handleTransaction} isAgentMode={isAgentMode} />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}