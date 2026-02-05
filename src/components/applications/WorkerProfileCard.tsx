 import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
 import { Badge } from '@/components/ui/badge';
 import { RatingStars } from '@/components/ui/rating-stars';
 import { User as UserType } from '@/types';
 import { User, MapPin, Phone, Briefcase, Calendar } from 'lucide-react';
 
 interface WorkerProfileCardProps {
   worker: UserType;
 }
 
 export function WorkerProfileCard({ worker }: WorkerProfileCardProps) {
   return (
     <Card className="border-secondary/30 bg-secondary/5">
       <CardHeader className="pb-3">
         <CardTitle className="text-base flex items-center gap-2">
           <User className="h-4 w-4 text-secondary" />
           Worker Profile
         </CardTitle>
       </CardHeader>
       <CardContent className="space-y-4">
         {/* Profile Header */}
         <div className="flex items-start gap-3">
           <div className="h-12 w-12 rounded-full bg-secondary/20 flex items-center justify-center">
             {worker.avatar ? (
               <img
                 src={worker.avatar}
                 alt={worker.name}
                 className="h-12 w-12 rounded-full object-cover"
               />
             ) : (
               <User className="h-6 w-6 text-secondary" />
             )}
           </div>
           <div className="flex-1">
             <h4 className="font-semibold text-foreground">{worker.name}</h4>
             {worker.rating !== undefined && (
               <RatingStars rating={worker.rating} size="sm" showValue />
             )}
           </div>
         </div>
 
         {/* Location */}
         {worker.location && (
           <div className="flex items-center gap-2 text-sm text-muted-foreground">
             <MapPin className="h-4 w-4 text-secondary" />
             <span>{worker.location}</span>
           </div>
         )}
 
         {/* Phone */}
         {worker.phone && (
           <div className="flex items-center gap-2 text-sm text-muted-foreground">
             <Phone className="h-4 w-4 text-secondary" />
             <span>{worker.phone}</span>
           </div>
         )}
 
         {/* Bio */}
         {worker.bio && (
           <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-md">
             {worker.bio}
           </p>
         )}
 
         {/* Skills */}
         {worker.skills && worker.skills.length > 0 && (
           <div className="space-y-2">
             <div className="flex items-center gap-2 text-sm font-medium text-foreground">
               <Briefcase className="h-4 w-4 text-secondary" />
               Skills
             </div>
             <div className="flex flex-wrap gap-1.5">
               {worker.skills.map((skill) => (
                 <Badge key={skill} variant="secondary" className="text-xs">
                   {skill}
                 </Badge>
               ))}
             </div>
           </div>
         )}
 
         {/* Member Since */}
         <div className="flex items-center gap-2 text-xs text-muted-foreground pt-2 border-t border-border">
           <Calendar className="h-3.5 w-3.5" />
           <span>Member since {worker.createdAt.toLocaleDateString()}</span>
         </div>
       </CardContent>
     </Card>
   );
 }