"use client";
import { cn } from "@/lib/utils";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Topbar = () => {
  const pathname = usePathname();

  return (
    <div className="fixed top-0 left-0 right-0 z-50 border-b border-rose-600/20 backdrop-blur-xl
">
      <div className="flex justify-between items-center md:px-[20%] py-3 px-[10%]">
        

        <div className="flex items-center gap-[50px] text-zinc-400">
          <Link href={"/"}>
            <h2 className="text-3xl font-semibold text-rose-400">Aleris</h2>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            {[
              { name: "Home", path: "/" },
              { name: "Model 1", path: "/model_1" },
              { name: "Model 2", path: "/model_2" },
            ].map((item) => (
              <Link key={item.path} href={item.path}>
                <div
                  className={cn(
                    "cursor-pointer transition-all duration-200 hover:text-rose-400",
                    pathname === item.path
                      ? "text-rose-400"
                      : "text-zinc-500"
                  )}
                >
                  {item.name}
                </div>
              </Link>
            ))}
          </div>
        </div>


        <div>
          <SignedOut>
            <SignInButton>
              <button className="cursor-pointer border border-zinc-400 text-zinc-500 rounded-lg px-4 py-2 hover:text-rose-400 hover:bg-white/10 hover:shadow-[0_0_20px_rgba(244,63,94,0.3)] transition-all duration-200">
                Sign In
              </button>
            </SignInButton>
          </SignedOut>
          <SignedIn>
            <UserButton />
          </SignedIn>
        </div>

      </div>
    </div>
  );
};

export default Topbar;
