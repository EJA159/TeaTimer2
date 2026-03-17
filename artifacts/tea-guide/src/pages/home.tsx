import { useState, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Leaf } from "lucide-react";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { TEA_DATABASE } from "@/lib/tea-data";
import { BrewingCard } from "@/components/brewing-card";

export default function Home() {
  const [selectedType, setSelectedType] = useState<string>("");
  const [selectedVariety, setSelectedVariety] = useState<string>("");

  // Get available varieties for the selected type
  const availableVarieties = useMemo(() => {
    if (!selectedType) return [];
    const category = TEA_DATABASE.find((c) => c.type === selectedType);
    return category ? category.varieties : [];
  }, [selectedType]);

  // Get the complete details for the selected variety
  const activeTeaDetails = useMemo(() => {
    if (!selectedType || !selectedVariety) return null;
    return availableVarieties.find((v) => v.name === selectedVariety) || null;
  }, [selectedVariety, availableVarieties]);

  // Handle changing the base type - reset the variety
  const handleTypeChange = (value: string) => {
    setSelectedType(value);
    setSelectedVariety("");
  };

  return (
    <div className="min-h-screen relative flex flex-col items-center">
      {/* Background Hero Image & Overlay */}
      <div className="absolute inset-0 w-full h-[55vh] -z-10 overflow-hidden">
        <img 
          src={`${import.meta.env.BASE_URL}images/tea-hero-bg.png`} 
          alt="Abstract tea background" 
          className="w-full h-full object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background" />
      </div>

      <main className="w-full max-w-3xl px-6 pt-24 pb-32 flex-1 flex flex-col items-center">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-16 space-y-4"
        >
          <div className="inline-flex items-center justify-center p-3 mb-4 rounded-full bg-primary/10 text-primary backdrop-blur-sm">
            <Leaf className="w-6 h-6" />
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-medium text-foreground tracking-tight">
            The Art of Steeping
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto text-balance">
            Discover the precise temperature, time, and technique to coax the perfect flavor from your favorite leaves.
          </p>
        </motion.div>

        {/* Selection Controls */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="w-full max-w-xl glass-card rounded-2xl p-6 sm:p-8 mb-12 flex flex-col sm:flex-row gap-6 relative z-10"
        >
          <div className="flex-1 space-y-2.5">
            <Label className="text-sm font-semibold text-muted-foreground uppercase tracking-wider pl-1">
              1. Select Type
            </Label>
            <Select value={selectedType} onValueChange={handleTypeChange}>
              <SelectTrigger className="w-full h-14 bg-white/50 dark:bg-black/20 border-border/50 text-base shadow-sm focus:ring-primary/20 transition-all">
                <SelectValue placeholder="What kind of tea?" />
              </SelectTrigger>
              <SelectContent className="rounded-xl border-border/50 shadow-xl bg-card/95 backdrop-blur-xl">
                {TEA_DATABASE.map((category) => (
                  <SelectItem 
                    key={category.type} 
                    value={category.type}
                    className="py-3 cursor-pointer focus:bg-primary/10"
                  >
                    {category.type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex-1 space-y-2.5">
            <Label className="text-sm font-semibold text-muted-foreground uppercase tracking-wider pl-1">
              2. Select Variety
            </Label>
            <Select 
              value={selectedVariety} 
              onValueChange={setSelectedVariety}
              disabled={!selectedType}
            >
              <SelectTrigger className="w-full h-14 bg-white/50 dark:bg-black/20 border-border/50 text-base shadow-sm focus:ring-primary/20 transition-all disabled:opacity-40">
                <SelectValue placeholder={selectedType ? "Choose a variety..." : "Select a type first"} />
              </SelectTrigger>
              <SelectContent className="rounded-xl border-border/50 shadow-xl bg-card/95 backdrop-blur-xl">
                {availableVarieties.map((variety) => (
                  <SelectItem 
                    key={variety.name} 
                    value={variety.name}
                    className="py-3 cursor-pointer focus:bg-primary/10"
                  >
                    {variety.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </motion.div>

        {/* Results Area */}
        <div className="w-full min-h-[400px] flex justify-center">
          <AnimatePresence mode="wait">
            {activeTeaDetails ? (
              <BrewingCard key={activeTeaDetails.name} variety={activeTeaDetails} />
            ) : (
              <motion.div 
                key="empty-state"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center text-center p-12 opacity-60"
              >
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                  <Leaf className="w-6 h-6 text-muted-foreground/50" />
                </div>
                <p className="text-muted-foreground text-lg">
                  Select your tea above to view<br/>the perfect brewing parameters.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </main>
    </div>
  );
}
