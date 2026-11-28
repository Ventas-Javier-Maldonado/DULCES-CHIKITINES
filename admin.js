(() => {
  "use strict";

  const menuButton = document.getElementById("menuButton");
  const sidebar = document.getElementById("sidebar");

  if (menuButton && sidebar) {
    menuButton.addEventListener("click", () => {
      sidebar.classList.toggle("open");
    });

    document.addEventListener("click", (event) => {
      const clickedInsideSidebar = sidebar.contains(event.target);
      const clickedMenuButton = menuButton.contains(event.target);

      if (!clickedInsideSidebar && !clickedMenuButton) {
        sidebar.classList.remove("open");
      }
    });
  }

  const todayDate = document.getElementById("todayDate");

  if (todayDate) {
    const date = new Date();

    todayDate.textContent = date.toLocaleDateString("es-MX", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }
})();
