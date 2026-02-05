import { useState } from 'react';
 import { useAuth } from '@/context/AuthContext';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { JobCard } from '@/components/dashboard/JobCard';
import { mockJobs } from '@/data/mockData';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
 import { Search, Filter, X, MapPin } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

 const categories = ['All', 'Painting', 'Gardening', 'Assembly', 'Plumbing', 'Cleaning', 'Electrical', 'Moving'];

export default function BrowseJobs() {
   const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
   const [showNearbyOnly, setShowNearbyOnly] = useState(false);
  const { toast } = useToast();
 
   const userLocation = user?.location?.toLowerCase() || '';

  const filteredJobs = mockJobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || job.category === selectedCategory;
     const matchesLocation = !showNearbyOnly || 
       job.location.toLowerCase().includes(userLocation) ||
       userLocation.includes(job.location.toLowerCase());
     return job.status === 'open' && matchesSearch && matchesCategory && matchesLocation;
  });

  const handleApply = (jobId: string) => {
    toast({
      title: 'Application submitted!',
      description: 'The job provider will review your application soon.',
    });
  };

  const handleViewJob = (jobId: string) => {
    toast({
      title: 'Coming soon',
      description: 'Detailed job view will be available soon.',
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            Browse Jobs
          </h1>
          <p className="text-muted-foreground">
            Find opportunities that match your skills
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-card rounded-2xl p-4 md:p-6 shadow-soft border border-border">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search jobs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 mt-4">
             {/* Nearby filter */}
             {userLocation && (
               <button
                 onClick={() => setShowNearbyOnly(!showNearbyOnly)}
                 className={`px-4 py-2 rounded-lg font-medium text-sm transition-all flex items-center gap-1.5 ${
                   showNearbyOnly
                     ? 'bg-success text-success-foreground'
                     : 'bg-muted text-muted-foreground hover:bg-muted/80'
                 }`}
               >
                 <MapPin className="h-4 w-4" />
                 Nearby
               </button>
             )}
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                  selectedCategory === category
                    ? 'bg-secondary text-secondary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        <div className="flex items-center justify-between">
          <p className="text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{filteredJobs.length}</span> jobs
          </p>
        </div>

        {/* Jobs Grid */}
        {filteredJobs.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredJobs.map(job => (
              <JobCard
                key={job.id}
                job={job}
                onApply={handleApply}
                onView={handleViewJob}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <Search className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">No jobs found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filters to find more opportunities.
            </p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
