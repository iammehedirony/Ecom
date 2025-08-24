const activePage = window.location.pathname
const navLink = document.querySelectorAll('nav a').forEach((link) => {
  if (link.href.includes(`${activePage}`)) {
    link.classList.add('active')
  }
})


const openNav = () => {
  const navContainer = document.getElementById('navContainer')
  const body = document.body;
  navContainer.classList.remove('hidden')
  navContainer.classList.remove('slideOut')
  navContainer.classList.add("slideIn");
  body.classList.add('overflow-hidden');
  
}

const closeNav = () => {
  const navContainer = document.getElementById('navContainer')
  const body = document.body;
  navContainer.classList.remove("slideIn");
  navContainer.classList.add('slideOut')
  setTimeout(() => {
    navContainer.classList.add('hidden');
    body.classList.remove('overflow-hidden');
  }, 400); 

}