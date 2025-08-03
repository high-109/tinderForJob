import { useState, useEffect } from 'react';
import { Job } from '@/components/job-card';

const GOOGLE_SHEET_ID = '1Ss761QQ0iwraN1p8fELYrg0spJpD9D--4WjT7Vlqj_A';
const SHEET_RANGE = 'A:E'; // Columns A through E (DateTime, Title, Description, Location, Apply Link)

export function useGoogleSheets() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        setError(null);

        // Using Google Sheets CSV export (public sheet)
        const csvUrl = `https://docs.google.com/spreadsheets/d/${GOOGLE_SHEET_ID}/export?format=csv&range=${SHEET_RANGE}`;
        
        const response = await fetch(csvUrl);
        
        if (!response.ok) {
          throw new Error(`Failed to fetch data: ${response.status}`);
        }
        
        const csvText = await response.text();
        const rows = csvText.split('\n').filter(row => row.trim());
        
        // Skip header row and parse data
        const jobData = rows.slice(1).map((row, index) => {
          const columns = parseCSVRow(row);
          
          if (columns.length >= 5) {
            return {
              id: `sheet-${index}`,
              dateTime: columns[0] || new Date().toISOString(),
              title: columns[1] || 'Untitled Position',
              description: columns[2] || 'No description available',
              location: columns[3] || 'Location not specified',
              applyLink: columns[4] || '#'
            };
          }
          return null;
        }).filter((job): job is Job => job !== null);

        setJobs(jobData);
      } catch (err) {
        console.error('Error fetching Google Sheets data:', err);
        setError('Failed to load jobs from Google Sheets');
        
        // Fallback to mock data if Google Sheets fails
        const mockJobs: Job[] = [
          {
            id: "mock-1",
            title: "Senior Frontend Developer",
            description: "Join our innovative team to build next-generation web applications using React, TypeScript, and modern tools. We're looking for someone passionate about creating exceptional user experiences.",
            location: "San Francisco, CA",
            applyLink: "https://example.com/apply/1",
            dateTime: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
          },
          {
            id: "mock-2",
            title: "Product Manager - AI",
            description: "Lead product development for our AI-powered features. Drive strategy, work with cross-functional teams, and shape the future of intelligent automation.",
            location: "Remote",
            applyLink: "https://example.com/apply/2",
            dateTime: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
          },
          {
            id: "mock-3",
            title: "UX Designer",
            description: "Create beautiful, intuitive designs that delight users. Collaborate with product and engineering teams to deliver exceptional user experiences.",
            location: "New York, NY",
            applyLink: "https://example.com/apply/3",
            dateTime: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
          }
        ];
        
        setJobs(mockJobs);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  return { jobs, loading, error, refetch: () => window.location.reload() };
}

// Helper function to parse CSV row accounting for quoted fields
function parseCSVRow(row: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;
  let i = 0;

  while (i < row.length) {
    const char = row[i];
    
    if (char === '"' && (i === 0 || row[i - 1] === ',')) {
      inQuotes = true;
    } else if (char === '"' && inQuotes && (i === row.length - 1 || row[i + 1] === ',')) {
      inQuotes = false;
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
      i++;
      continue;
    } else {
      current += char;
    }
    i++;
  }
  
  result.push(current.trim());
  return result.map(field => field.replace(/^"|"$/g, '')); // Remove surrounding quotes
}