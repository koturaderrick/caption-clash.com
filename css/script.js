const topFace = document.querySelector('.top');
const button = document.getElementById('openBox');

let isOpen = false;
button.addEventListener('click', () => {
  if(!isOpen){
    topFace.style.transform = 'rotateX(-120deg) translateY(-75px)'; // open lid
    isOpen = true;
  } else {
    topFace.style.transform = 'rotateX(0deg) translateY(-75px)'; // close lid
    isOpen = false;
  }
});
