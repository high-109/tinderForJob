import { Job } from "./job-card";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, ExternalLink, Trash2, Heart } from "lucide-react";
import { cn } from "@/lib/utils";

interface SavedJobsProps {
  savedJobs: Job[];
  onRemoveJob: (jobId: string) => void;
}

export const SavedJobs = ({ savedJobs, onRemoveJob }: SavedJobsProps) => {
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

  if (savedJobs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center space-y-6">
        <div className="w-20 h-20 bg-gradient-accent rounded-full flex items-center justify-center animate-pulse-glow">
          <Heart className="w-10 h-10 text-accent-foreground" />
        </div>
        
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-foreground">No Saved Jobs Yet</h2>
          <p className="text-muted-foreground max-w-md">
            Start swiping to save jobs you're interested in. Your saved positions will appear here for easy access.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-foreground">Saved Jobs</h2>
        <p className="text-muted-foreground">
          {savedJobs.length} job{savedJobs.length !== 1 ? 's' : ''} saved for later
        </p>
      </div>

      <div className="grid gap-4">
        {savedJobs.map((job, index) => (
          <Card 
            key={job.id}
            className={cn(
              "p-6 bg-gradient-card shadow-card hover:shadow-card-hover transition-all duration-300",
              "border-2 border-transparent hover:border-primary/20",
              "animate-card-appear"
            )}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="space-y-4">
              {/* Header */}
              <div className="flex justify-between items-start gap-4">
                <div className="flex-1 space-y-2">
                  <h3 className="text-xl font-bold text-foreground leading-tight">
                    {job.title}
                  </h3>
                  
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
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

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onRemoveJob(job.id)}
                  className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              {/* Description */}
              <p className="text-card-foreground leading-relaxed text-sm">
                {job.description.length > 150 
                  ? `${job.description.substring(0, 150)}...` 
                  : job.description
                }
              </p>

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <Button 
                  onClick={() => window.open(job.applyLink, '_blank')}
                  className="flex-1 bg-gradient-accent hover:bg-gradient-accent/90 text-accent-foreground font-semibold group"
                >
                  <span>Apply Now</span>
                  <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                
                <Button
                  variant="outline"
                  onClick={() => onRemoveJob(job.id)}
                  className="border-destructive/30 text-destructive hover:bg-destructive hover:text-destructive-foreground transition-colors"
                >
                  Remove
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};