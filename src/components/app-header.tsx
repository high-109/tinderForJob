import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Heart, Target, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

interface AppHeaderProps {
  currentView: 'swipe' | 'saved';
  onViewChange: (view: 'swipe' | 'saved') => void;
  savedJobsCount: number;
}

export const AppHeader = ({ currentView, onViewChange, savedJobsCount }: AppHeaderProps) => {
  return (
    <header className="sticky top-0 z-50 bg-gradient-background border-b border-border/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center shadow-glow">
              <Target className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                SwipeHire
              </h1>
              <p className="text-xs text-muted-foreground">Find your perfect match</p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button
              variant={currentView === 'swipe' ? 'default' : 'ghost'}
              onClick={() => onViewChange('swipe')}
              className={cn(
                "transition-all duration-300",
                currentView === 'swipe' 
                  ? "bg-gradient-primary text-primary-foreground shadow-glow" 
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Discover
            </Button>
            
            <Button
              variant={currentView === 'saved' ? 'default' : 'ghost'}
              onClick={() => onViewChange('saved')}
              className={cn(
                "relative transition-all duration-300",
                currentView === 'saved' 
                  ? "bg-gradient-accent text-accent-foreground shadow-glow" 
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Heart className="w-4 h-4 mr-2" />
              Saved
              {savedJobsCount > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-accent text-accent-foreground text-xs font-bold rounded-full flex items-center justify-center animate-bounce-in">
                  {savedJobsCount}
                </span>
              )}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};