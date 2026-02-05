import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { RatingStars } from '@/components/ui/rating-stars';
import { RatingModal } from '@/components/rating/RatingModal';
 import { mockApplications, mockJobs, mockUsers } from '@/data/mockData';
 import { WorkerProfileCard } from '@/components/applications/WorkerProfileCard';
import { useToast } from '@/hooks/use-toast';
import {
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
  Calendar,
  DollarSign,
  Star,
  User,
   ChevronDown,
   ChevronUp,
} from 'lucide-react';

export default function Applications() {
  const { user } = useAuth();
  const { toast } = useToast();
   const [expandedProfiles, setExpandedProfiles] = useState<Record<string, boolean>>({});
  const [ratingModal, setRatingModal] = useState<{
    open: boolean;
    workerName: string;
    workerId: string;
    jobTitle: string;
    applicationId: string;
  } | null>(null);

  const isWorker = user?.role === 'worker';
  const isProvider = user?.role === 'provider';

  // Get applications based on role
  const applications = isWorker
    ? mockApplications.filter((a) => a.workerId === user?.id)
    : mockApplications;

  const statusConfig = {
    pending: {
      label: 'Pending',
      variant: 'secondary' as const,
      icon: Clock,
      color: 'text-muted-foreground',
    },
    accepted: {
      label: 'Accepted',
      variant: 'default' as const,
      icon: CheckCircle,
      color: 'text-success',
    },
    rejected: {
      label: 'Rejected',
      variant: 'destructive' as const,
      icon: XCircle,
      color: 'text-destructive',
    },
  };

  const handleAccept = (applicationId: string) => {
    toast({
      title: 'Application Accepted',
      description: 'The worker has been notified.',
    });
  };

  const handleReject = (applicationId: string) => {
    toast({
      title: 'Application Rejected',
      description: 'The worker has been notified.',
    });
  };

  const handleRatingSubmit = (rating: number, comment: string) => {
    toast({
      title: 'Rating Submitted!',
      description: `You rated the worker ${rating} stars.`,
    });
    setRatingModal(null);
  };
 
   const toggleProfile = (applicationId: string) => {
     setExpandedProfiles(prev => ({
       ...prev,
       [applicationId]: !prev[applicationId],
     }));
   };
 
   const getWorkerProfile = (workerId: string) => {
     return mockUsers.find(u => u.id === workerId);
   };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            {isWorker ? 'My Applications' : 'Job Applications'}
          </h1>
          <p className="text-muted-foreground">
            {isWorker
              ? 'Track the status of your job applications'
              : 'Review and manage worker applications'}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
                  <Clock className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {applications.filter((a) => a.status === 'pending').length}
                  </p>
                  <p className="text-sm text-muted-foreground">Pending</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-success/10 flex items-center justify-center">
                  <CheckCircle className="h-5 w-5 text-success" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {applications.filter((a) => a.status === 'accepted').length}
                  </p>
                  <p className="text-sm text-muted-foreground">Accepted</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-destructive/10 flex items-center justify-center">
                  <XCircle className="h-5 w-5 text-destructive" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {applications.filter((a) => a.status === 'rejected').length}
                  </p>
                  <p className="text-sm text-muted-foreground">Rejected</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Applications List */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              {isWorker ? 'Your Applications' : 'Received Applications'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {applications.length > 0 ? (
              <div className="space-y-4">
                {applications.map((application) => {
                  const job = mockJobs.find((j) => j.id === application.jobId);
                  const status = statusConfig[application.status];
                  const StatusIcon = status.icon;

                  return (
                    <div
                      key={application.id}
                      className="p-4 rounded-lg border border-border bg-card hover:shadow-soft transition-shadow"
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        {/* Job Info */}
                        <div className="flex-1 space-y-2">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-semibold text-foreground">
                                {application.jobTitle}
                              </h3>
                              {isProvider && (
                                <div className="flex items-center gap-2 mt-1">
                                  <div className="h-6 w-6 rounded-full bg-secondary flex items-center justify-center">
                                    <User className="h-3.5 w-3.5 text-secondary-foreground" />
                                  </div>
                                  <span className="text-sm text-muted-foreground">
                                    {application.workerName}
                                  </span>
                                  {application.workerRating && (
                                    <RatingStars
                                      rating={application.workerRating}
                                      size="sm"
                                      showValue={true}
                                    />
                                  )}
                                </div>
                              )}
                            </div>
                            <Badge variant={status.variant} className="gap-1.5">
                              <StatusIcon className="h-3.5 w-3.5" />
                              {status.label}
                            </Badge>
                          </div>

                          {/* Application Details */}
                          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1.5">
                              <Calendar className="h-4 w-4" />
                              Applied: {application.appliedAt.toLocaleDateString()}
                            </div>
                            {job && (
                              <div className="flex items-center gap-1.5">
                                <DollarSign className="h-4 w-4" />
                                ${job.payment}
                              </div>
                            )}
                          </div>

                          {/* Message */}
                          {application.message && (
                            <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-md">
                              "{application.message}"
                            </p>
                          )}
                        </div>

                        {/* Actions */}
                        <div className="flex flex-wrap gap-2">
                          {job && (
                            <Button variant="outline" size="sm" asChild>
                              <Link to={`/dashboard/jobs/${job.id}`}>
                                <Eye className="h-4 w-4 mr-1.5" />
                                View Job
                              </Link>
                            </Button>
                          )}

                          {isProvider && application.status === 'pending' && (
                            <>
                               <Button
                                 variant="outline"
                                 size="sm"
                                 onClick={() => toggleProfile(application.id)}
                               >
                                 <User className="h-4 w-4 mr-1.5" />
                                 View Profile
                                 {expandedProfiles[application.id] ? (
                                   <ChevronUp className="h-4 w-4 ml-1" />
                                 ) : (
                                   <ChevronDown className="h-4 w-4 ml-1" />
                                 )}
                               </Button>
                              <Button
                                size="sm"
                                onClick={() => handleAccept(application.id)}
                                className="bg-success hover:bg-success/90"
                              >
                                <CheckCircle className="h-4 w-4 mr-1.5" />
                                Accept
                              </Button>
                              <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => handleReject(application.id)}
                              >
                                <XCircle className="h-4 w-4 mr-1.5" />
                                Reject
                              </Button>
                            </>
                          )}

                          {isProvider && application.status === 'accepted' && job?.status === 'completed' && (
                            <Button
                              variant="accent"
                              size="sm"
                              onClick={() =>
                                setRatingModal({
                                  open: true,
                                  workerName: application.workerName,
                                  workerId: application.workerId,
                                  jobTitle: application.jobTitle,
                                  applicationId: application.id,
                                })
                              }
                            >
                              <Star className="h-4 w-4 mr-1.5" />
                              Rate Worker
                            </Button>
                          )}
                        </div>
                      </div>
                       {/* Expanded Worker Profile */}
                       {isProvider && expandedProfiles[application.id] && (
                         <div className="mt-4 pt-4 border-t border-border">
                           {(() => {
                             const workerProfile = getWorkerProfile(application.workerId);
                             return workerProfile ? (
                               <WorkerProfileCard worker={workerProfile} />
                             ) : (
                               <p className="text-sm text-muted-foreground">
                                 Worker profile not available
                               </p>
                             );
                           })()}
                         </div>
                       )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">
                  No Applications Yet
                </h3>
                <p className="text-muted-foreground mb-4">
                  {isWorker
                    ? "You haven't applied to any jobs yet."
                    : "You haven't received any applications yet."}
                </p>
                {isWorker && (
                  <Button asChild>
                    <Link to="/dashboard/jobs">Browse Jobs</Link>
                  </Button>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Rating Modal */}
      {ratingModal && (
        <RatingModal
          open={ratingModal.open}
          onOpenChange={(open) => !open && setRatingModal(null)}
          targetName={ratingModal.workerName}
          targetRole="worker"
          jobTitle={ratingModal.jobTitle}
          onSubmit={handleRatingSubmit}
        />
      )}
    </DashboardLayout>
  );
}
