const themeToggle =
document.getElementById("themeToggle");

themeToggle.onclick = () => {

  document.body.classList.toggle("dark");

};

const openLogin =
document.getElementById("openLogin");

const modal =
document.getElementById("loginModal");

openLogin.onclick = () => {

  modal.classList.add("active");

};

modal.onclick = (e) => {

  if(e.target === modal){

    modal.classList.remove("active");

  }

};