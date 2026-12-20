'use strict';

const destination = new URL('https://aonx.nekoweb.org');
destination.pathname = window.location.pathname;
destination.search = window.location.search;
destination.hash = window.location.hash;

document.getElementById('destination').href = destination.href;
window.location.replace(destination.href);
