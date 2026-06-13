import AuthForm from '../components/auth/AuthForm';

export default function Register() {
  return (
    <div className="min-h-screen pt-16 flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <span className="text-5xl">🏔️</span>
          <h1 className="font-display text-4xl text-parchment mt-4 mb-2">Join the Journey</h1>
          <p className="text-parchment/40 font-body text-sm">Create an account to save favourites and write reviews</p>
        </div>
        <div className="glass rounded-2xl p-8">
          <AuthForm mode="register" />
        </div>
      </div>
    </div>
  );
}
