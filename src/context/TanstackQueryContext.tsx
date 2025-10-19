"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { useState } from "react";

function TanstackQueryProvider({ children }: { children: React.ReactNode }) {
  // Crear QueryClient dentro del componente para evitar compartir
  // el mismo cliente entre diferentes requests en el servidor
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            // Configuración por defecto para todas las queries
            staleTime: 60 * 1000, // Los datos se consideran frescos por 1 minuto
            refetchOnWindowFocus: false, // No refetch al cambiar de pestaña
            retry: 1, // Reintentar 1 vez si falla
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {/* DevTools solo visible en desarrollo */}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

export default TanstackQueryProvider;
