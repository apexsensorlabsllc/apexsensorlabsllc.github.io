// Open links that leave the docs site (the "Main Website" tab, the banner at
// the top, the footer icon) in a new tab, so readers keep their place here.
// Material has no option for this on nav links, hence the script.
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll('a[href^="http"]').forEach(function (link) {
    if (link.hostname !== window.location.hostname) {
      link.target = "_blank";
      link.rel = "noopener";
    }
  });
});
