import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, ExternalLink, Heart, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Job {
  id: string;
  title: string;
  description: string;
  location: string;
  applyLink: string;
  dateTime: string;
}

interface JobCardProps {
  job: Job;
  onSwipeRight: (job: Job) => void;
  onSwipeLeft: (job: Job) => void;
  className?: string;
}

export const JobCard = ({ job, onSwipeRight, onSwipeLeft, className }: JobCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [swipeDirection, setSwipeDirection] = useState<'left' | 'right' | null>(null);

  const formatRelativeTime = (dateTime: string) => {
    const date = new Date(dateTime);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return "Just now";
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    
    const diffInWeeks = Math.floor(diffInDays / 7);
    return `${diffInWeeks}w ago`;
  };

  const handleSwipe = (direction: 'left' | 'right') => {
    setSwipeDirection(direction);
    setTimeout(() => {
      if (direction === 'right') {
        onSwipeRight(job);
      } else {
        onSwipeLeft(job);
      }
    }, 600);
  };

  const truncateDescription = (text: string, maxLength: number = 120) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  return (
    <Card 
      className={cn(
        "relative w-full max-w-sm mx-auto bg-gradient-card shadow-card hover:shadow-card-hover transition-all duration-300",
        "border-2 border-transparent hover:border-primary/20",
        "animate-card-appear",
        swipeDirection === 'right' && "animate-swipe-right",
        swipeDirection === 'left' && "animate-swipe-left",
        className
      )}
    >
      {/* Swipe Feedback Overlay */}
      {swipeDirection && (
        <div className={cn(
          "absolute inset-0 flex items-center justify-center z-10 rounded-lg",
          "transition-opacity duration-300",
          swipeDirection === 'right' ? "bg-success/20" : "bg-destructive/20"
        )}>
          <div className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-full text-white font-bold text-lg",
            "animate-bounce-in",
            swipeDirection === 'right' ? "bg-success" : "bg-destructive"
          )}>
            {swipeDirection === 'right' ? (
              <>
                <Heart className="w-6 h-6" />
                SAVED
              </>
            ) : (
              <>
                <X className="w-6 h-6" />
                SKIPPED
              </>
            )}
          </div>
        </div>
      )}

      <div className="p-6 space-y-4">
        {/* Header */}
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-foreground leading-tight">
            {job.title}
          </h2>
          
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>{job.location}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{formatRelativeTime(job.dateTime)}</span>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <p className="text-card-foreground leading-relaxed">
            {isExpanded ? job.description : truncateDescription(job.description)}
          </p>
          
          {job.description.length > 120 && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-primary hover:text-primary-glow font-medium text-sm transition-colors"
            >
              {isExpanded ? "Show less" : "Read more"}
            </button>
          )}
        </div>

        {/* Apply Button */}
        <Button 
          onClick={() => window.open(job.applyLink, '_blank')}
          className="w-full bg-gradient-accent hover:bg-gradient-accent/90 text-accent-foreground font-semibold py-3 group"
        >
          <span>Apply Now</span>
          <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>

        {/* Action Buttons */}
        <div className="flex gap-4 pt-2">
          <Button
            variant="outline"
            size="lg"
            onClick={() => handleSwipe('left')}
            className="flex-1 border-destructive/30 text-destructive hover:bg-destructive hover:text-destructive-foreground transition-colors"
            disabled={swipeDirection !== null}
          >
            <X className="w-5 h-5 mr-2" />
            Skip
          </Button>
          
          <Button
            size="lg"
            onClick={() => handleSwipe('right')}
            className="flex-1 bg-gradient-primary hover:bg-gradient-primary/90 text-primary-foreground transition-all"
            disabled={swipeDirection !== null}
          >
            <Heart className="w-5 h-5 mr-2" />
            Save
          </Button>
        </div>
      </div>
    </Card>
  );
};