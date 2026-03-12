import { auth, signOut } from "@/auth";
import { redirect } from "next/navigation";

export default async function Dashboard() {
  const session = await auth();

  if (!session) redirect("/sign-in");

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <h1 className="text-3xl font-bold">Welcome to Dashboard! 🎉</h1>
      <p className="text-lg">Hello, {session.user?.name}!</p>
      <p className="text-gray-500">Email: {session.user?.email}</p>
      <img
        src={session.user?.image ?? ""}
        alt="Profile"
        className="w-16 h-16 rounded-full"
      />
      <form
        action={async () => {
          "use server";
          await signOut({ redirectTo: "/" });
        }}
      >
        <button
          type="submit"
          className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600"
        >
          Sign Out
        </button>
      </form>
    </div>
  );
}
