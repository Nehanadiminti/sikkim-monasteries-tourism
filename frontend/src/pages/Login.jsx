import AuthForm from '../components/auth/AuthForm';

export default function Login() {
  return (
    <div className="min-h-screen pt-16 flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <span className="text-5xl">🙏</span>
          <h1 className="font-display text-4xl text-parchment mt-4 mb-2">Welcome Back</h1>
          <p className="text-parchment/40 font-body text-sm">Enter your credentials to continue your journey</p>
        </div>
        <div className="glass rounded-2xl p-8">
          <AuthForm mode="login" />
        </div>
      </div>
    </div>
  );
}
