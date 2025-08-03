import { useState, useEffect } from "react";
import { JobCard, Job } from "./job-card";
import { Button } from "@/components/ui/button";
import { Heart, RotateCcw, Sparkles, Loader2, RefreshCw, AlertCircle } from "lucide-react";
import { useGoogleSheets } from "@/hooks/use-google-sheets";
import { cn } from "@/lib/utils";

interface JobSwipeInterfaceProps {
  onJobSaved: (job: Job) => void;
  savedJobIds: string[];
}

export const JobSwipeInterface = ({ onJobSaved, savedJobIds }: JobSwipeInterfaceProps) => {
  const { jobs, loading, error, refetch } = useGoogleSheets();
  const [currentJobIndex, setCurrentJobIndex] = useState(0);
  const [swipedJobs, setSwipedJobs] = useState<string[]>([]);

  const currentJob = jobs[currentJobIndex];
  const hasMoreJobs = currentJobIndex < jobs.length - 1;

  const handleSwipeRight = (job: Job) => {
    onJobSaved(job);
    setSwipedJobs(prev => [...prev, job.id]);
    moveToNextJob();
  };

  const handleSwipeLeft = (job: Job) => {
    setSwipedJobs(prev => [...prev, job.id]);
    moveToNextJob();
  };

  const moveToNextJob = () => {
    if (hasMoreJobs) {
      setCurrentJobIndex(prev => prev + 1);
    }
  };

  const resetSwipes = () => {
    setCurrentJobIndex(0);
    setSwipedJobs([]);
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[500px] text-center space-y-6">
        <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center animate-pulse-glow">
          <Loader2 className="w-10 h-10 text-primary-foreground animate-spin" />
        </div>
        
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-foreground">Loading Jobs...</h2>
          <p className="text-muted-foreground max-w-md">
            Fetching the latest opportunities from our database
          </p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[500px] text-center space-y-6">
        <div className="w-20 h-20 bg-destructive/20 rounded-full flex items-center justify-center">
          <AlertCircle className="w-10 h-10 text-destructive" />
        </div>
        
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-foreground">Connection Error</h2>
          <p className="text-muted-foreground max-w-md">
            {error}. We've loaded some sample jobs for you to try.
          </p>
        </div>

        <Button 
          onClick={refetch}
          className="bg-gradient-primary hover:bg-gradient-primary/90 text-primary-foreground"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Try Again
        </Button>
      </div>
    );
  }

  // No jobs state
  if (!currentJob) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[500px] text-center space-y-6">
        <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center animate-pulse-glow">
          <Sparkles className="w-10 h-10 text-primary-foreground" />
        </div>
        
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-foreground">All Caught Up!</h2>
          <p className="text-muted-foreground max-w-md">
            You've reviewed all available positions. Check back later for new opportunities or reset to review jobs again.
          </p>
        </div>

        <div className="flex gap-4">
          <Button
            onClick={resetSwipes}
            variant="outline"
            className="flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Reset & Review Again
          </Button>
          
          <Button 
            onClick={refetch}
            className="bg-gradient-primary hover:bg-gradient-primary/90 text-primary-foreground"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Check for New Jobs
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Progress Indicator */}
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>Job {currentJobIndex + 1} of {jobs.length}</span>
        <span>{jobs.length - currentJobIndex - 1} remaining</span>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
        <div 
          className="h-full bg-gradient-primary transition-all duration-500 ease-out"
          style={{ width: `${((currentJobIndex + 1) / jobs.length) * 100}%` }}
        />
      </div>

      {/* Job Card */}
      <div className="relative">
        <JobCard
          key={currentJob.id}
          job={currentJob}
          onSwipeRight={handleSwipeRight}
          onSwipeLeft={handleSwipeLeft}
          className="animate-card-appear"
        />

        {/* Next Card Preview */}
        {hasMoreJobs && (
          <div className="absolute inset-0 -z-10 transform translate-y-4 scale-95 opacity-50">
            <JobCard
              job={jobs[currentJobIndex + 1]}
              onSwipeRight={() => {}}
              onSwipeLeft={() => {}}
              className="pointer-events-none"
            />
          </div>
        )}
      </div>

      {/* Quick Stats */}
      <div className="flex justify-center gap-8 text-center">
        <div className="space-y-1">
          <div className="text-2xl font-bold text-foreground">{swipedJobs.length}</div>
          <div className="text-xs text-muted-foreground">Reviewed</div>
        </div>
        <div className="space-y-1">
          <div className="text-2xl font-bold text-success">{savedJobIds.length}</div>
          <div className="text-xs text-muted-foreground">Saved</div>
        </div>
        <div className="space-y-1">
          <div className="text-2xl font-bold text-muted-foreground">{jobs.length - currentJobIndex - 1}</div>
          <div className="text-xs text-muted-foreground">Remaining</div>
        </div>
      </div>
    </div>
  );
};