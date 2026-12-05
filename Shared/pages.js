(() => {
  const home = document.getElementById("home");
  const create = document.getElementById("create-page");
  const footer = document.querySelector(".site-footer");
  const announcement = document.querySelector(".announcement-bar");
  const homeTitle = document.title;
  const canonical = document.querySelector('link[rel="canonical"]');
  const homeCanonical = canonical.href;
  const scrollPositions = { home:0, create:0 };
  let currentPage = document.documentElement.dataset.page;

  function renderPage(focus = false) {
    const page = /^\/create(?:\/|$)/.test(location.pathname) ? "create" : "home";
    const creating = page === "create";
    document.documentElement.dataset.page = page;
    home.hidden = creating;
    create.hidden = !creating;
    footer.hidden = !creating;
    announcement.hidden = !creating;
    document.title = creating ? "Upload photos – Good Frame" : homeTitle;
    canonical.href = creating ? new URL("/create", homeCanonical).href : homeCanonical;
    currentPage = page;
    if (focus) {
      (creating ? create : home).focus({ preventScroll:true });
      window.scrollTo({ top:scrollPositions[page], behavior:"instant" });
    }
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-page-link]");
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target || link.hasAttribute("download")) return;
    const url = new URL(link.href);
    if (url.origin !== location.origin) return;
    event.preventDefault();
    scrollPositions[currentPage] = window.scrollY;
    if (url.pathname !== location.pathname) history.pushState(null, "", url.pathname);
    renderPage(true);
  });
  window.addEventListener("popstate", () => {
    scrollPositions[currentPage] = window.scrollY;
    renderPage(true);
  });
  renderPage();
})();
