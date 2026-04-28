// ─── NAV TOGGLE ───────────────────────────────────
function toggleNav() {
  // Support both naming patterns across pages
  var ham  = document.getElementById('ham')  || document.getElementById('burger');
  var menu = document.getElementById('mobMenu') || document.getElementById('mobNav');
  if (ham)  ham.classList.toggle('open');
  if (menu) menu.classList.toggle('open');
}
 
// Close mobile menu when clicking outside
document.addEventListener('click', function (e) {
  var ham  = document.getElementById('ham')  || document.getElementById('burger');
  var menu = document.getElementById('mobMenu') || document.getElementById('mobNav');
  if (!ham || !menu) return;
  if (!ham.contains(e.target) && !menu.contains(e.target)) {
    ham.classList.remove('open');
    menu.classList.remove('open');
  }
});
 
// Navbar scroll shrink effect
window.addEventListener('scroll', function () {
  var nav = document.getElementById('navbar');
  if (!nav) return;
  if (window.scrollY > 50) {
    nav.classList.add('nav-scrolled');
  } else {
    nav.classList.remove('nav-scrolled');
  }
});