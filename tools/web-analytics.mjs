export const webAnalytics = `<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token":"73124dfe16c94d35a520cd0c01d693f0"}'></script>`;

const visitRoutes = new Map([
  ["/", "gallery"],
  ["/study-at-the-easel.html", "easel"]
]);

export function visitLog(path) {
  const route = visitRoutes.get(path);
  if (!route) return "";
  return `<p class="wrap visit-notice"><small>This portfolio keeps a private log of the connecting IP address, page and time for seven days.</small></p>
<script type="module">
  if (location.origin === "https://panahkhamesi.github.io") {
    fetch("https://portfolio-visits.eagelrobin.workers.dev/visit/${route}", {
      method: "POST", credentials: "omit", referrerPolicy: "no-referrer", keepalive: true
    }).catch(() => {});
  }
</script>`;
}
