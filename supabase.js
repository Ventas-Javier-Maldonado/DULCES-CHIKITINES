
/* ==========================================================
   CHIKITINES
   CONEXIÓN CON BARRIO DIGITAL CATÁLOGOS E INVENTARIO
   ========================================================== */

(() => {
  "use strict";

  // --------------------------------------------------------
  // CONFIGURACIÓN DE CATÁLOGOS
  // --------------------------------------------------------

  const CATALOGOS_URL =
    "https://epxbvaeantfeduhkolal.supabase.co";

  const CATALOGOS_KEY =
    "sb_publishable_jVso9pjnYOF-X6nBHDNEZg_IOurDgJ7";

  // --------------------------------------------------------
  // CONFIGURACIÓN DE INVENTARIO
  // --------------------------------------------------------

  const INVENTARIO_URL =
    "https://xfckcrnwexbvdzajbxdt.supabase.co";

  const INVENTARIO_KEY =
    "sb_publishable__EfZUx64lOuSVTHCg3yM_w_w2wvGfdz";

  // --------------------------------------------------------
  // VERIFICAR LIBRERÍA
  // --------------------------------------------------------

  if (
    !window.supabase ||
    typeof window.supabase.createClient !== "function"
  ) {
    console.error(
      "Chikitines: no se encontró la librería Supabase."
    );

    return;
  }

  const createClient = window.supabase.createClient;

  // --------------------------------------------------------
  // CLIENTE DE CATÁLOGOS
  // --------------------------------------------------------

  const catalogos = createClient(
    CATALOGOS_URL,
    CATALOGOS_KEY,
    {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true
      },

      db: {
        schema: "public"
      }
    }
  );

  // --------------------------------------------------------
  // CLIENTE DE INVENTARIO
  // --------------------------------------------------------

  const inventario = createClient(
    INVENTARIO_URL,
    INVENTARIO_KEY,
    {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true
      },

      db: {
        schema: "public"
      }
    }
  );

  // --------------------------------------------------------
  // EXPONER CLIENTES PARA LOS DEMÁS ARCHIVOS
  // --------------------------------------------------------

  window.BD_SUPABASE = {
    catalogos,
    inventario,

    negocio: {
      nombre: "Dulces Chikitines",
      slug: "dulces-chikitines",
      id: "5991f3bd-7c37-479e-a85e-6e0945a217af"
    }
  };

  console.log(
    "Chikitines: conexiones de Catálogos e Inventario inicializadas."
  );

})();
