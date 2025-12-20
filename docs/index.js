/*Select and cache the <main> element in a variable named mainEl.

Set the background color of mainEl to the value stored in the --main-bg CSS custom property.

Hint: Assign a string that uses the CSS var() function like this: 'var(--main-bg)'.

Set the content of mainEl to <h1>DOM Manipulation</h1>. There are a variety of ways to do this; pick whichever one that you think works best in this situation.

Add a class of flex-ctr to mainEl.

Hint: Use the Element.classList API.*/
// Part 1: Getting Started
import "./styles.css";
// Menu data structure

const mainEl = document.querySelector('main');
mainEl.style.backgroundColor = 'var(--main-bg)';
mainEl.innerHTML = '<h1>DOM Manipulation</h1>';
mainEl.classList.add('flex-ctr');

// Part 2: Creating a Menu Bar
const topMenuEl = document.querySelector('nav#top-menu');
topMenuEl.style.height = '100%';
topMenuEl.style.backgroundColor = 'var(--top-menu-bg)';
topMenuEl.classList.add('flex-around');

// Part 3: Adding Menu Buttons
var menuLinks = [
  { text: 'about', href: '/about' },
  { text: 'catalog', href: '/catalog' },
  { text: 'orders', href: '/orders' },
  { text: 'account', href: '/account' },
];

menuLinks.forEach(link => {
  const linkEl = document.createElement('a');
  linkEl.href = link.href;
  linkEl.textContent = link.text;
  topMenuEl.appendChild(linkEl);
});
