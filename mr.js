const wrapper = document.querySelector('.wrapper');
const loginLink = document.querySelector('.login-link');
const registerLink = document.querySelector('.register-link');
const btnPopup = document.querySelector('.btnlogin-popup');
const iconClose = document.querySelector('.icon-close');

registerLink.onclick = (e) => {
    e.preventDefault();
    wrapper.classList.add('active-register');
};

loginLink.onclick = (e) => {
    e.preventDefault();
    wrapper.classList.remove('active-register');
};

btnPopup.onclick = () => {
    wrapper.classList.add('active');
};

iconClose.onclick = () => {
    wrapper.classList.remove('active');
    wrapper.classList.remove('active-register');
};
