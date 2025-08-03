import { useState } from "react";
import { AppHeader } from "@/components/app-header";
import { JobSwipeInterface } from "@/components/job-swipe-interface";
import { SavedJobs } from "@/components/saved-jobs";
import { Job } from "@/components/job-card";

const Index = () => {
  const [currentView, setCurrentView] = useState<'swipe' | 'saved'>('swipe');
  const [savedJobs, setSavedJobs] = useState<Job[]>([]);

  const handleJobSaved = (job: Job) => {
    setSavedJobs(prev => {
      if (prev.find(savedJob => savedJob.id === job.id)) {
        return prev;
      }
      return [...prev, job];
    });
  };

  const handleRemoveJob = (jobId: string) => {
    setSavedJobs(prev => prev.filter(job => job.id !== jobId));
  };

  const savedJobIds = savedJobs.map(job => job.id);

  return (
    <div className="min-h-screen bg-gradient-background">
      <AppHeader 
        currentView={currentView}
        onViewChange={setCurrentView}
        savedJobsCount={savedJobs.length}
      />
      
      <main className="container mx-auto px-4 py-8 max-w-lg">
        {currentView === 'swipe' ? (
          <JobSwipeInterface 
            onJobSaved={handleJobSaved}
            savedJobIds={savedJobIds}
          />
        ) : (
          <SavedJobs 
            savedJobs={savedJobs}
            onRemoveJob={handleRemoveJob}
          />
        )}
      </main>
    </div>
  );
};

export default Index;
