import { Job } from '@/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Calendar, DollarSign, User } from 'lucide-react';

interface JobCardProps {
  job: Job;
  onApply?: (jobId: string) => void;
  onView?: (jobId: string) => void;
  showApply?: boolean;
  showProvider?: boolean;
}

export function JobCard({ job, onApply, onView, showApply = true, showProvider = true }: JobCardProps) {
  const statusColors = {
    open: 'bg-success/10 text-success border-success/20',
    'in-progress': 'bg-accent/10 text-accent border-accent/20',
    completed: 'bg-secondary/10 text-secondary border-secondary/20',
    cancelled: 'bg-destructive/10 text-destructive border-destructive/20',
  };

  return (
    <div className="bg-card rounded-2xl p-6 shadow-soft border border-border hover:shadow-card transition-all duration-300 group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Badge className={statusColors[job.status]} variant="outline">
              {job.status.replace('-', ' ')}
            </Badge>
            <span className="text-sm text-muted-foreground">{job.category}</span>
          </div>
          <h3 className="text-lg font-semibold text-foreground group-hover:text-secondary transition-colors">
            {job.title}
          </h3>
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold text-success">${job.payment}</span>
        </div>
      </div>

      <p className="text-muted-foreground mb-4 line-clamp-2">
        {job.description}
      </p>

      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
        <div className="flex items-center gap-1.5">
          <MapPin className="h-4 w-4" />
          {job.location}
        </div>
        <div className="flex items-center gap-1.5">
          <Calendar className="h-4 w-4" />
          Due: {new Date(job.deadline).toLocaleDateString()}
        </div>
        {showProvider && (
          <div className="flex items-center gap-1.5">
            <User className="h-4 w-4" />
            {job.providerName}
          </div>
        )}
      </div>

      <div className="flex items-center gap-3 pt-4 border-t border-border">
        {showApply && job.status === 'open' && onApply && (
          <Button 
            variant="accent" 
            className="flex-1"
            onClick={() => onApply(job.id)}
          >
            Apply Now
          </Button>
        )}
        {onView && (
          <Button 
            variant="outline" 
            className={showApply && job.status === 'open' ? '' : 'flex-1'}
            onClick={() => onView(job.id)}
          >
            View Details
          </Button>
        )}
      </div>
    </div>
  );
}
