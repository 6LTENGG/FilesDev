import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { UserRole } from '@/types';
import { Briefcase, Eye, EyeOff, Loader2, HardHat, Building2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
 import { WorkerProfileSetup } from '@/components/registration/WorkerProfileSetup';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
   const [step, setStep] = useState<'credentials' | 'profile'>('credentials');
   const [profileData, setProfileData] = useState<{
     bio: string;
     location: string;
     phone: string;
     skills: string[];
   } | null>(null);
  const { register } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

   const handleCredentialsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!role) {
      toast({
        title: 'Please select a role',
        description: 'Choose whether you want to find work or hire help.',
        variant: 'destructive',
      });
      return;
    }
 
     // For workers, show profile setup step
     if (role === 'worker') {
       setStep('profile');
       return;
     }
 
     // For providers, complete registration directly
     await completeRegistration();
   };
 
   const handleProfileComplete = async (data: {
     bio: string;
     location: string;
     phone: string;
     skills: string[];
   }) => {
     setProfileData(data);
     await completeRegistration(data);
   };
 
   const completeRegistration = async (profileInfo?: {
     bio: string;
     location: string;
     phone: string;
     skills: string[];
   }) => {
     if (!role) return;

    setIsLoading(true);

    try {
       await register(name, email, password, role, profileInfo);
      toast({
        title: 'Account created!',
        description: 'Welcome to JobsForAll. Let\'s get you started.',
      });
      navigate('/dashboard');
    } catch (error) {
      toast({
        title: 'Registration failed',
        description: 'Something went wrong. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
   };

  return (
    <div className="min-h-screen bg-muted/30 flex flex-col">
      {/* Header */}
      <header className="py-4 px-6">
        <Link to="/" className="inline-flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
            <Briefcase className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-foreground">JobsForAll</span>
        </Link>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="bg-card rounded-2xl shadow-card border border-border p-8">
           {step === 'credentials' ? (
             <>
               <div className="text-center mb-8">
                 <h1 className="text-2xl font-bold text-foreground mb-2">Create Account</h1>
                 <p className="text-muted-foreground">Join us in creating opportunities</p>
                </div>
 
               <form onSubmit={handleCredentialsSubmit} className="space-y-6">
                 {/* Role Selection */}
                 <div className="space-y-3">
                   <Label>I want to...</Label>
                   <div className="grid grid-cols-2 gap-4">
                     <button
                       type="button"
                       onClick={() => setRole('worker')}
                       className={`p-4 rounded-xl border-2 text-center transition-all ${
                         role === 'worker'
                           ? 'border-secondary bg-secondary/10 text-secondary'
                           : 'border-border hover:border-secondary/50 hover:bg-muted'
                       }`}
                     >
                       <HardHat className={`h-8 w-8 mx-auto mb-2 ${role === 'worker' ? 'text-secondary' : 'text-muted-foreground'}`} />
                       <span className="font-semibold text-foreground">Find Work</span>
                       <p className="text-xs text-muted-foreground mt-1">I'm looking for jobs</p>
                     </button>
                     <button
                       type="button"
                       onClick={() => setRole('provider')}
                       className={`p-4 rounded-xl border-2 text-center transition-all ${
                         role === 'provider'
                           ? 'border-secondary bg-secondary/10 text-secondary'
                           : 'border-border hover:border-secondary/50 hover:bg-muted'
                       }`}
                     >
                       <Building2 className={`h-8 w-8 mx-auto mb-2 ${role === 'provider' ? 'text-secondary' : 'text-muted-foreground'}`} />
                       <span className="font-semibold text-foreground">Hire Help</span>
                       <p className="text-xs text-muted-foreground mt-1">I need workers</p>
                     </button>
                   </div>
                 </div>
 
                 <div className="space-y-2">
                   <Label htmlFor="name">Full Name</Label>
                   <Input
                     id="name"
                     type="text"
                     placeholder="John Doe"
                     value={name}
                     onChange={(e) => setName(e.target.value)}
                     required
                     className="h-12"
                   />
                 </div>
 
                 <div className="space-y-2">
                   <Label htmlFor="email">Email Address</Label>
                   <Input
                     id="email"
                     type="email"
                     placeholder="you@example.com"
                     value={email}
                     onChange={(e) => setEmail(e.target.value)}
                     required
                     className="h-12"
                   />
                 </div>
 
                 <div className="space-y-2">
                   <Label htmlFor="password">Password</Label>
                   <div className="relative">
                     <Input
                       id="password"
                       type={showPassword ? 'text' : 'password'}
                       placeholder="Create a strong password"
                       value={password}
                       onChange={(e) => setPassword(e.target.value)}
                       required
                       minLength={6}
                       className="h-12 pr-12"
                     />
                     <button
                       type="button"
                       onClick={() => setShowPassword(!showPassword)}
                       className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                       aria-label={showPassword ? 'Hide password' : 'Show password'}
                     >
                       {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                     </button>
                   </div>
                 </div>
 
                 <Button
                   type="submit"
                   variant="accent"
                   size="lg"
                   className="w-full"
                   disabled={isLoading}
                 >
                   {isLoading ? (
                     <>
                       <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                       Creating account...
                     </>
                   ) : role === 'worker' ? (
                     'Continue to Profile Setup'
                   ) : (
                     'Create Account'
                   )}
                 </Button>
               </form>
 
               <div className="mt-6 text-center">
                 <p className="text-muted-foreground">
                   Already have an account?{' '}
                   <Link to="/login" className="text-secondary font-medium hover:underline">
                     Log in
                   </Link>
                 </p>
               </div>
             </>
           ) : (
             <>
               {/* Back button */}
               <button
                 type="button"
                 onClick={() => setStep('credentials')}
                 className="text-sm text-muted-foreground hover:text-foreground mb-4 flex items-center gap-1"
               >
                 ← Back
               </button>
               <WorkerProfileSetup
                 onComplete={handleProfileComplete}
                 isLoading={isLoading}
               />
             </>
           )}
         </div>
       </div>
     </main>
   </div>
 );
 }
