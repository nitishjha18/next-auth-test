import { signIn } from "@/auth";

export default function SignInPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6">
      <h1 className="text-3xl font-bold">Sign In</h1>
      <form
        action={async () => {
          "use server";
          await signIn("google", { redirectTo: "/dashboard" });
        }}
      >
        <button
          type="submit"
          className="bg-white text-black border px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-gray-100"
        >
          Continue with Google
        </button>
      </form>
    </div>
  );
}
