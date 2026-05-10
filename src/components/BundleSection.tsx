import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Wifi, PhoneCall, Zap, CheckCircle2, TrendingUp, Info } from "lucide-react";
import { 
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface BundleSectionProps {
  type: "data" | "airtime" | "mashup";
  onSelect: (item: string, price: number) => void;
  isAgentMode?: boolean;
}

export function BundleSection({ type, onSelect, isAgentMode = false }: BundleSectionProps) {
  const initialBundles = {
    data: [
      { id: "d1", name: "Daily 500MB", basePrice: 2, volume: "500MB", validity: "24 Hours" },
      { id: "d2", name: "Weekly 2GB", basePrice: 10, volume: "2GB", validity: "7 Days" },
      { id: "d3", name: "Monthly 10GB", basePrice: 40, volume: "10GB", validity: "30 Days" },
      { id: "d4", name: "Monthly 30GB", basePrice: 100, volume: "30GB", validity: "30 Days", recommended: true },
      { id: "d5", name: "Big Bundle 100GB", basePrice: 300, volume: "100GB", validity: "90 Days" },
      { id: "d6", name: "Night Owl 5GB", basePrice: 5, volume: "5GB", validity: "Night only" },
    ],
    airtime: [
      { id: "a1", name: "Quick GHS 5", basePrice: 5, bonus: "2X Bonus" },
      { id: "a2", name: "Quick GHS 10", basePrice: 10, bonus: "2X Bonus" },
      { id: "a3", name: "Standard GHS 20", basePrice: 20, bonus: "3X Bonus", recommended: true },
      { id: "a4", name: "Value GHS 50", basePrice: 50, bonus: "5X Bonus" },
      { id: "a5", name: "Premium GHS 100", basePrice: 100, bonus: "5X Bonus" },
      { id: "a6", name: "Mega GHS 200", basePrice: 200, bonus: "10X Bonus" },
    ],
    mashup: [
      { id: "m1", name: "Mashup GHS 1", basePrice: 1, data: "100MB", voice: "10 Min", recommended: true },
      { id: "m2", name: "Mashup GHS 5", basePrice: 5, data: "600MB", voice: "60 Min" },
      { id: "m3", name: "Mashup GHS 10", basePrice: 10, data: "1.5GB", voice: "150 Min" },
      { id: "m4", name: "Mashup GHS 20", basePrice: 20, data: "4GB", voice: "400 Min" },
    ]
  };

  // Agent Selling Prices State
  const [sellingPrices, setSellingPrices] = useState<Record<string, number>>(() => {
    const saved = localStorage.getItem("agent_selling_prices");
    return saved ? JSON.parse(saved) : {};
  });

  const handlePriceChange = (id: string, price: string) => {
    const numPrice = parseFloat(price);
    if (!isNaN(numPrice)) {
      const newPrices = { ...sellingPrices, [id]: numPrice };
      setSellingPrices(newPrices);
      localStorage.setItem("agent_selling_prices", JSON.stringify(newPrices));
    }
  };

  const getIcon = () => {
    switch (type) {
      case "data": return <Wifi className="h-5 w-5 text-blue-500" />;
      case "airtime": return <PhoneCall className="h-5 w-5 text-purple-500" />;
      case "mashup": return <Zap className="h-5 w-5 text-orange-500" />;
    }
  };

  const currentBundles = initialBundles[type];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {currentBundles.map((item: any, idx: number) => {
        const agentPrice = (item.basePrice * 0.95).toFixed(2); // 5% Agent discount
        const sellingPrice = sellingPrices[item.id] || item.basePrice;
        const profit = (sellingPrice - parseFloat(agentPrice)).toFixed(2);

        return (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className={`relative p-6 rounded-2xl border ${
              item.recommended 
                ? "border-primary bg-primary/5 ring-1 ring-primary/20" 
                : "border-border hover:border-primary/40 bg-white dark:bg-slate-900"
            } transition-all duration-300 group`}
          >
            {item.recommended && (
              <Badge className="absolute -top-3 left-6 px-3 bg-primary text-white border-none">
                Recommended
              </Badge>
            )}
            
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2 rounded-lg ${
                type === "data" ? "bg-blue-100 dark:bg-blue-900/30" : type === "airtime" ? "bg-purple-100 dark:bg-purple-900/30" : "bg-orange-100 dark:bg-orange-900/30"
              }`}>
                {getIcon()}
              </div>
              <div className="text-right">
                <span className="text-2xl font-bold">GHS {isAgentMode ? sellingPrice : item.basePrice}</span>
              </div>
            </div>

            <h3 className="text-lg font-bold mb-1">{item.name}</h3>
            
            <div className="space-y-2 mb-6 min-h-[60px]">
              {"volume" in item && (
                <div className="flex items-center text-sm text-muted-foreground">
                  <CheckCircle2 className="h-4 w-4 mr-2 text-green-500" /> {item.volume} Data
                </div>
              )}
              {"validity" in item && (
                <div className="flex items-center text-sm text-muted-foreground">
                  <CheckCircle2 className="h-4 w-4 mr-2 text-green-500" /> {item.validity} Validity
                </div>
              )}
              {"bonus" in item && (
                <div className="flex items-center text-sm text-muted-foreground">
                  <CheckCircle2 className="h-4 w-4 mr-2 text-green-500" /> {item.bonus}
                </div>
              )}
              {"data" in item && (
                <div className="flex items-center text-sm text-muted-foreground">
                  <CheckCircle2 className="h-4 w-4 mr-2 text-green-500" /> {item.data} Data + {item.voice}
                </div>
              )}
            </div>

            {isAgentMode && (
              <div className="mb-6 space-y-3 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl border border-dashed">
                <div className="flex justify-between items-center text-xs font-medium">
                  <span className="flex items-center gap-1">
                    Your Price: <span className="text-green-600 font-bold">GHS {agentPrice}</span>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Info className="h-3 w-3 text-muted-foreground cursor-help" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Agent price includes a 5% discount.</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </span>
                  <span className="text-blue-600 flex items-center gap-1">
                    Profit: GHS {profit} <TrendingUp className="h-3 w-3" />
                  </span>
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground mb-1 block">Set Selling Price</label>
                  <div className="flex gap-2">
                    <Input 
                      type="number" 
                      value={sellingPrice} 
                      onChange={(e) => handlePriceChange(item.id, e.target.value)}
                      className="h-8 text-sm"
                    />
                  </div>
                </div>
              </div>
            )}

            <Button 
              className={`w-full rounded-xl ${item.recommended ? "bg-primary" : "bg-slate-900 hover:bg-slate-800"} group-hover:scale-[1.02] transition-transform`}
              onClick={() => onSelect(item.name, isAgentMode ? parseFloat(agentPrice) : item.basePrice)}
            >
              {isAgentMode ? "Agent Buy" : "Purchase Now"}
            </Button>
          </motion.div>
        );
      })}
    </div>
  );
}