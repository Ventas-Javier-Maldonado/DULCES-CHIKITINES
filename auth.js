/* ==========================================================
   CHIKITINES
   AUTENTICACIÓN DEL ADMINISTRADOR
   Acceso persistente mediante Barrio Digital Inventario
   ========================================================== */

(() => {
  "use strict";

  const EMAIL_PREDETERMINADO = "ventas.rodrigomaldonado@gmail.com";

  const crearPantallaAcceso = () => {
    const pantalla = document.createElement("div");

    pantalla.id = "authScreen";
    pantalla.className = "auth-screen";

    pantalla.innerHTML = `
      <div class="auth-decoration auth-decoration-one"></div>
      <div class="auth-decoration auth-decoration-two"></div>

      <section class="auth-card">
        <div class="auth-brand">
          <div class="auth-brand-icon">C</div>

          <div class="auth-brand-name">
            <strong>Chikitines</strong>
            <span>Dulcería y más...</span>
          </div>
        </div>

        <div class="auth-heading">
          <span class="auth-eyebrow">ÁREA PRIVADA</span>
          <h1>¡Qué gusto verte!</h1>
          <p>Ingresa para administrar tu negocio.</p>
        </div>

        <form id="authForm" class="auth-form">
          <label for="authEmail">Correo electrónico</label>

          <input
            id="authEmail"
            name="email"
            type="email"
            value="${EMAIL_PREDETERMINADO}"
            placeholder="Tu correo electrónico"
            autocomplete="username"
            required
          >

          <label for="authPassword">Contraseña</label>

          <div class="auth-password-wrap">
            <input
              id="authPassword"
              name="password"
              type="password"
              placeholder="Escribe tu contraseña"
              autocomplete="current-password"
              required
            >

            <button
              id="authTogglePassword"
              class="auth-eye-button"
              type="button"
              aria-label="Mostrar contraseña"
              title="Mostrar contraseña"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"
                ></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
            </button>
          </div>

          <p
            id="authMessage"
            class="auth-message"
            role="alert"
          ></p>

          <div class="auth-submit-wrap">
            <button
              id="authSubmit"
              class="auth-submit"
              type="submit"
            >
              Entrar al administrador
            </button>
          </div>
        </form>

        <div class="auth-footer">
          <span class="auth-footer-dot"></span>
          Acceso seguro · Chikitines
        </div>
      </section>
    `;

    document.body.appendChild(pantalla);

    return pantalla;
  };

  const iniciar = async () => {
    const pantalla = crearPantallaAcceso();

    const formulario = document.getElementById("authForm");
    const campoEmail = document.getElementById("authEmail");
    const campoPassword = document.getElementById("authPassword");
    const botonMostrar = document.getElementById("authTogglePassword");
    const botonEntrar = document.getElementById("authSubmit");
    const mensaje = document.getElementById("authMessage");

    const mostrarMensaje = (texto, tipo = "error") => {
      mensaje.textContent = texto;
      mensaje.className = `auth-message ${tipo}`;
    };

    const limpiarMensaje = () => {
      mensaje.textContent = "";
      mensaje.className = "auth-message";
    };

    const cambiarEstadoAcceso = (sesion) => {
      if (sesion && sesion.user) {
        document.body.classList.add("authenticated");
        insertarBotonCerrarSesion();
      } else {
        document.body.classList.remove("authenticated");
      }
    };

    const insertarBotonCerrarSesion = () => {
      if (document.getElementById("authLogout")) {
        return;
      }

      const boton = document.createElement("button");

      boton.id = "authLogout";
      boton.className = "auth-logout";
      boton.type = "button";
      boton.textContent = "Cerrar sesión";

      const contenedor =
        document.querySelector(".top-actions") ||
        document.querySelector(".sidebar");

      if (contenedor) {
        contenedor.appendChild(boton);
      } else {
        document.querySelector(".admin-layout")?.appendChild(boton);
      }

      boton.addEventListener("click", async () => {
        boton.disabled = true;
        boton.textContent = "Saliendo...";

        const { error } = await auth.signOut();

        if (error) {
          boton.disabled = false;
          boton.textContent = "Cerrar sesión";
          console.error("Error al cerrar sesión:", error);
          return;
        }

        document.body.classList.remove("authenticated");
        campoPassword.value = "";
        limpiarMensaje();
        campoEmail.focus();
      });
    };

    const cliente = window.BD_SUPABASE?.inventario;

    if (!cliente || !cliente.auth) {
      mostrarMensaje(
        "No se pudo iniciar el sistema de acceso. Revisa la conexión."
      );
      return;
    }

    const auth = cliente.auth;

    botonMostrar.addEventListener("click", () => {
      const mostrar = campoPassword.type === "password";

      campoPassword.type = mostrar ? "text" : "password";

      botonMostrar.setAttribute(
        "aria-label",
        mostrar ? "Ocultar contraseña" : "Mostrar contraseña"
      );

      botonMostrar.setAttribute(
        "title",
        mostrar ? "Ocultar contraseña" : "Mostrar contraseña"
      );
    });

    formulario.addEventListener("submit", async (event) => {
      event.preventDefault();

      limpiarMensaje();

      const email = campoEmail.value.trim();
      const password = campoPassword.value;

      if (!email || !password) {
        mostrarMensaje("Escribe tu correo y contraseña.");
        return;
      }

      botonEntrar.disabled = true;
      botonEntrar.textContent = "Verificando acceso...";

      const { data, error } = await auth.signInWithPassword({
        email,
        password
      });

      botonEntrar.disabled = false;
      botonEntrar.textContent = "Entrar al administrador";

      if (error) {
        mostrarMensaje(
          "No se pudo iniciar sesión. Verifica tu correo y contraseña."
        );

        campoPassword.focus();
        return;
      }

      campoPassword.value = "";
      cambiarEstadoAcceso(data.session);
      limpiarMensaje();
    });

    auth.onAuthStateChange((evento, sesion) => {
      if (evento === "SIGNED_OUT" || sesion) {
        cambiarEstadoAcceso(sesion);
      }
    });

    const { data, error } = await auth.getSession();

    if (error) {
      mostrarMensaje(
        "No fue posible verificar tu sesión. Intenta ingresar nuevamente."
      );

      console.error("Error al consultar sesión:", error);
      return;
    }

    cambiarEstadoAcceso(data.session);

    if (!data.session) {
      campoEmail.focus();
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
