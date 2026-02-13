import { fetchData, toggleDarkMode } from './script2.js';

document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('myButton');
    button.addEventListener('click', () => {
        fetchData();
    });

    const darkModeToggle = document.getElementById('darkmode-toggle');
    darkModeToggle.addEventListener('click', () => {
        toggleDarkMode();
    });
});


