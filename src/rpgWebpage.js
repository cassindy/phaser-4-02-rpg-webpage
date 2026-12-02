export {};
const response = await fetch('data/navList.json');
const navList = await response.json();

let nav = document.querySelector('.nav');
let webpageContainer = document.querySelector('.webpageContainer');

if (nav) {
  let childText = 'This is the navigation bar';
  nav.appendChild(document.createTextNode(childText));
  nav.appendChild(document.createTextNode(childText));
  nav.appendChild(document.createTextNode(childText));
}
