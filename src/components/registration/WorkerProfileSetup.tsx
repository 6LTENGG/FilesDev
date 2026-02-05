 import { useState } from 'react';
 import { Button } from '@/components/ui/button';
 import { Input } from '@/components/ui/input';
 import { Label } from '@/components/ui/label';
 import { Textarea } from '@/components/ui/textarea';
 import { Badge } from '@/components/ui/badge';
 import { MapPin, X, Plus, User, Briefcase, ArrowRight, Loader2 } from 'lucide-react';
 
 const availableSkills = [
   'Painting', 'Gardening', 'Assembly', 'Plumbing', 'Cleaning',
   'Moving', 'Carpentry', 'Electrical', 'Landscaping', 'Handyman',
   'Cooking', 'Childcare', 'Pet Care', 'Tutoring', 'Delivery'
 ];
 
 interface WorkerProfileSetupProps {
   onComplete: (profileData: {
     bio: string;
     location: string;
     phone: string;
     skills: string[];
   }) => void;
   isLoading?: boolean;
 }
 
 export function WorkerProfileSetup({ onComplete, isLoading }: WorkerProfileSetupProps) {
   const [bio, setBio] = useState('');
   const [location, setLocation] = useState('');
   const [phone, setPhone] = useState('');
   const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
 
   const toggleSkill = (skill: string) => {
     if (selectedSkills.includes(skill)) {
       setSelectedSkills(selectedSkills.filter((s) => s !== skill));
     } else if (selectedSkills.length < 6) {
       setSelectedSkills([...selectedSkills, skill]);
     }
   };
 
   const handleSubmit = (e: React.FormEvent) => {
     e.preventDefault();
     onComplete({ bio, location, phone, skills: selectedSkills });
   };
 
   return (
     <form onSubmit={handleSubmit} className="space-y-6">
       <div className="text-center mb-6">
         <div className="h-16 w-16 rounded-full bg-secondary/20 flex items-center justify-center mx-auto mb-4">
           <User className="h-8 w-8 text-secondary" />
         </div>
         <h2 className="text-xl font-bold text-foreground">Set Up Your Profile</h2>
         <p className="text-muted-foreground text-sm mt-1">
           Help job providers know more about you
         </p>
       </div>
 
       {/* Location */}
       <div className="space-y-2">
         <Label htmlFor="location" className="flex items-center gap-2">
           <MapPin className="h-4 w-4 text-secondary" />
           Your Location
         </Label>
         <Input
           id="location"
           placeholder="e.g., Downtown City, North District"
           value={location}
           onChange={(e) => setLocation(e.target.value)}
           required
           className="h-12"
         />
         <p className="text-xs text-muted-foreground">
           This helps you find nearby jobs
         </p>
       </div>
 
       {/* Phone */}
       <div className="space-y-2">
         <Label htmlFor="phone">Phone Number (Optional)</Label>
         <Input
           id="phone"
           type="tel"
           placeholder="+1 (555) 123-4567"
           value={phone}
           onChange={(e) => setPhone(e.target.value)}
           className="h-12"
         />
       </div>
 
       {/* Bio */}
       <div className="space-y-2">
         <Label htmlFor="bio">About You</Label>
         <Textarea
           id="bio"
           placeholder="Tell job providers about your experience and what makes you a great worker..."
           value={bio}
           onChange={(e) => setBio(e.target.value)}
           rows={3}
           className="resize-none"
         />
       </div>
 
       {/* Skills */}
       <div className="space-y-3">
         <Label className="flex items-center gap-2">
           <Briefcase className="h-4 w-4 text-secondary" />
           Your Skills (Select up to 6)
         </Label>
         <div className="flex flex-wrap gap-2">
           {availableSkills.map((skill) => {
             const isSelected = selectedSkills.includes(skill);
             return (
               <button
                 key={skill}
                 type="button"
                 onClick={() => toggleSkill(skill)}
                 className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                   isSelected
                     ? 'bg-secondary text-secondary-foreground'
                     : 'bg-muted text-muted-foreground hover:bg-muted/80'
                 }`}
               >
                 {isSelected && <X className="h-3 w-3 inline mr-1" />}
                 {skill}
               </button>
             );
           })}
         </div>
         {selectedSkills.length > 0 && (
           <p className="text-xs text-muted-foreground">
             {selectedSkills.length}/6 skills selected
           </p>
         )}
       </div>
 
       <Button
         type="submit"
         variant="accent"
         size="lg"
         className="w-full"
         disabled={isLoading || !location}
       >
         {isLoading ? (
           <>
             <Loader2 className="mr-2 h-5 w-5 animate-spin" />
             Setting up...
           </>
         ) : (
           <>
             Continue
             <ArrowRight className="ml-2 h-5 w-5" />
           </>
         )}
       </Button>
     </form>
   );
 }