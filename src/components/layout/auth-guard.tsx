"use client";

import { useSession } from "next-auth/react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, ReactNode } from "react";
import { Loader2 } from "lucide-react";

const PUBLIC_PATHS = ["/auth/signin"];

export function AuthGuard({ children }: { children: ReactNode }) {
  const { status } = useSession();
  const pathname = usePathname();
  const router = useRouter();

  const isPublic = PUBLIC_PATHS.some((p) => pathname.startsWith(p));

  useEffect(() => {
    if (status === "unauthenticated" && !isPublic) {
      router.push("/auth/signin");
    }
    if (status === "authenticated" && isPublic) {
      router.push("/");
    }
  }, [status, isPublic, router]);

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isPublic && status === "unauthenticated") {
    return null;
  }

  return <>{children}</>;
}
