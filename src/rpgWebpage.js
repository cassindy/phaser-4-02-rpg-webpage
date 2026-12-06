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
    button.dataset.page = navList.items[i].text;
    button.addEventListener('click', () => {
      // webpageContainer.textContent = `You clicked on ${button.dataset.page}`;
      console.log(`You clicked on ${button.dataset.page}`);
    });
  }
}
