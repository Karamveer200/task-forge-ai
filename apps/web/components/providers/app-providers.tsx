"use client";

import { useState } from "react";
import { PrivyProvider } from "@privy-io/react-auth";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Theme } from "frosted-ui";
import { Toaster } from "sonner";
import { ProfileSync } from "@/hooks/use-profile";

interface AppProvidersProps {
  children: React.ReactNode;
}

export const AppProviders = ({ children }: AppProvidersProps) => {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30_000,
            refetchOnWindowFocus: false,
          },
        },
      }),
  );

  const privyAppId = process.env.NEXT_PUBLIC_PRIVY_APP_ID ?? "";

  return (
    <PrivyProvider
      appId={privyAppId}
      config={{
        appearance: {
          theme: "dark",
          accentColor: "#FA4616",
        },
        loginMethods: ["wallet", "email"],
        embeddedWallets: {
          createOnLogin: "users-without-wallets",
        },
      }}
    >
      <QueryClientProvider client={queryClient}>
        <Theme appearance="dark" accentColor="orange" grayColor="gray" hasBackground={false}>
          <ProfileSync />
          {children}
          <Toaster theme="dark" position="bottom-right" richColors closeButton />
        </Theme>
      </QueryClientProvider>
    </PrivyProvider>
  );
};
