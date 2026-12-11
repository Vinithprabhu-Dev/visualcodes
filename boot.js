// With JavaScript, the pre-rendered markup stays hidden until React has rendered the page (see mount in src/shared.tsx);
// a fallback shows it anyway after 4s. A file instead of an inline script, so the CSP in _headers can forbid inline code.
document.documentElement.classList.add("js")
setTimeout(function () {
    var r = document.getElementById("root")
    r && r.removeAttribute("data-prerendered")
}, 4000)
