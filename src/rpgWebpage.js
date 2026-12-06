export {};
const response = await fetch('src/data/navList.json');
const navList = await response.json();

let nav = document.querySelector('.nav');
// let webpageContainer = document.querySelector('.webpageContainer');

if (nav) {
  for (let i = 0; i < navList.items.length; i++) {
    const button = document.createElement('button');
    nav.appendChild(button);
    button.textContent = navList.items[i].text;
    button.classList.add('navItem');
  }
}
