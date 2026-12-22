// Counts visits to this site with GoatCounter, which sets no cookies, and shows
// the total in the footer. count.js is GoatCounter's own script, served from here.
(() => {
  const CODE = "lerime";
  const site = `https://${CODE}.goatcounter.com`;

  // count.js finds where to send the visit in this attribute, so it is set first.
  const counter = document.createElement("script");
  counter.dataset.goatcounter = `${site}/count`;
  counter.async = true;
  counter.src = "count.js";
  document.head.appendChild(counter);

  // The total stays hidden until there is one to show: none yet, a blocker or an
  // error all leave the footer as it is.
  const label = document.querySelector(".visits");
  if (!label) return;
  fetch(`${site}/counter/TOTAL.json`)
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      const visits = Number(String(data?.count ?? "").replace(/\D/g, ""));
      if (!(visits > 0)) return;
      // No-break spaces keep “· 1,234 visits” together when the footer wraps.
      label.textContent = ` ·\u00a0${visits.toLocaleString("en-US")}\u00a0${visits === 1 ? "visit" : "visits"}`;
      label.hidden = false;
    })
    .catch(() => {});
})();
