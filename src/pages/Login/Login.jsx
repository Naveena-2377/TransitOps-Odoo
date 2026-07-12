import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { ROLES } from '../../utils/constants';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  MapPin,
  Navigation,
  BarChart3,
  ShieldCheck,
  Truck
} from 'lucide-react';

export default function Login() {
  const [isSignup, setIsSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: '', password: '', name: '', role: ROLES.FLEET_MANAGER });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (isSignup) {
        await signUp(form.email, form.password, form.name, form.role);
      } else {
        await signIn(form.email, form.password);
      }
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'An error occurred during authentication.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex bg-gray-50 font-sans">
      
      {/* Left Panel - Branding & Features (Hidden on mobile) */}
      <div className="hidden lg:flex flex-col justify-between w-[55%] bg-primary-50 p-12 relative overflow-hidden">
        {/* Background Decorative Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #0066FF 1px, transparent 0)', backgroundSize: '32px 32px' }}>
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-16">
            <div className="w-8 h-8 bg-primary-brand rounded-full flex items-center justify-center text-white">
              <MapPin className="w-5 h-5 fill-white text-primary-brand" />
            </div>
            <span className="text-xl font-bold text-gray-900 tracking-tight">TransitOps</span>
          </div>

          <h1 className="text-5xl font-extrabold text-gray-900 leading-tight mb-6">
            Smarter Fleets.<br />
            <span className="text-primary-brand">Better Operations.</span>
          </h1>
          
          <p className="text-lg text-gray-600 max-w-md mb-12">
            Real-time tracking, intelligent routing, and fleet insights — all in one place.
          </p>
        </div>

        {/* Abstract UI Elements */}
        <div className="relative flex-1 w-full flex items-center justify-center pointer-events-none z-0">
           {/* Decorative route line */}
           <svg className="absolute w-[120%] h-[120%] text-primary-300 opacity-50" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0,50 Q25,20 50,50 T100,50" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
           </svg>
           {/* Main Truck Graphic Placeholder */}
           <div className="relative z-10 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-4">
              <div className="w-16 h-16 bg-primary-brand rounded-xl flex items-center justify-center shadow-inner">
                 <Truck className="w-8 h-8 text-white" />
              </div>
              <div>
                 <div className="text-sm font-semibold text-gray-900">TransitOps Fleet</div>
                 <div className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                   <div className="w-2 h-2 rounded-full bg-green-500"></div> Live Tracking
                 </div>
              </div>
           </div>
        </div>

        <div className="relative z-10 grid grid-cols-4 gap-6 mt-12">
          {[
            { icon: MapPin, label: 'Real-time\nTracking' },
            { icon: Navigation, label: 'Smart\nRouting' },
            { icon: BarChart3, label: 'Fleet\nInsights' },
            { icon: ShieldCheck, label: 'Secure\n& Reliable' },
          ].map((feature, idx) => (
            <div key={idx} className="flex flex-col items-start gap-3">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center text-primary-brand">
                <feature.icon className="w-6 h-6" />
              </div>
              <span className="text-sm font-medium text-gray-700 whitespace-pre-line leading-tight">
                {feature.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel - Auth Form */}
      <div className="flex-1 flex flex-col justify-center items-center p-6 sm:p-12 bg-white">
        
        {/* Mobile Header */}
        <div className="lg:hidden flex items-center gap-2 mb-10 w-full max-w-md">
          <div className="w-8 h-8 bg-primary-brand rounded-full flex items-center justify-center text-white">
            <MapPin className="w-5 h-5 fill-white text-primary-brand" />
          </div>
          <span className="text-xl font-bold text-gray-900 tracking-tight">TransitOps</span>
        </div>

        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            {isSignup ? 'Create account' : 'Welcome back! 👋'}
          </h2>
          <p className="text-gray-500 mb-8">
            {isSignup ? 'Sign up for your TransitOps account' : 'Login to your TransitOps account'}
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            
            {isSignup && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <div className="relative">
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Jane Doe"
                      className="w-full pl-4 pr-4 py-2.5 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-brand focus:border-primary-brand outline-none transition-all shadow-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                  <div className="relative">
                    <select
                      name="role"
                      value={form.role}
                      onChange={handleChange}
                      required
                      className="w-full pl-4 pr-10 py-2.5 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-brand focus:border-primary-brand outline-none transition-all shadow-sm appearance-none"
                    >
                      {Object.values(ROLES).map(role => (
                        <option key={role} value={role}>{role}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <Mail className="h-5 w-5" />
                </div>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="you@company.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-brand focus:border-primary-brand outline-none transition-all shadow-sm"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-sm font-medium text-gray-700">Password</label>
                {!isSignup && (
                  <a href="#" className="text-sm font-medium text-primary-600 hover:text-primary-800">
                    Forgot password?
                  </a>
                )}
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <Lock className="h-5 w-5" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-10 py-2.5 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-brand focus:border-primary-brand outline-none transition-all shadow-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-100 text-sm text-red-600">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 bg-primary-brand hover:bg-primary-700 text-white font-medium rounded-lg transition-colors focus:ring-4 focus:ring-primary-200 disabled:opacity-70 disabled:cursor-not-allowed shadow-sm mt-2"
            >
              {loading ? 'Please wait...' : isSignup ? 'Sign Up' : 'Login'}
            </button>
          </form>

          <div className="mt-6 flex items-center justify-center space-x-4">
            <div className="h-px bg-gray-200 flex-1"></div>
            <span className="text-sm text-gray-500 font-medium">or</span>
            <div className="h-px bg-gray-200 flex-1"></div>
          </div>

          <button
            type="button"
            className="mt-6 w-full py-2.5 px-4 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium rounded-lg transition-colors shadow-sm flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          <div className="mt-10 flex items-center justify-center gap-4 bg-gray-50 p-4 rounded-xl border border-gray-100">
            <span className="text-sm text-gray-500 font-medium">
              {isSignup ? 'Already have an account?' : "Don't have an account?"}
            </span>
            <div className="flex items-center gap-2">
              <span className={`text-sm font-medium ${!isSignup ? 'text-primary-brand' : 'text-gray-400'}`}>Login</span>
              <button
                type="button"
                onClick={() => setIsSignup(!isSignup)}
                className="relative inline-flex h-6 w-11 items-center rounded-full bg-primary-brand transition-colors focus:outline-none"
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isSignup ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
              <span className={`text-sm font-medium ${isSignup ? 'text-primary-brand' : 'text-gray-400'}`}>Sign up</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
