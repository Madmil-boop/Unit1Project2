

export function fetchData() {
    fetch('https://data.fixer.io/api/latest?access_key=0b4cf6c5e3a5a5df2d598ad75137b380&format=1')
        .then((r) => {return r.json()})
        .then((j) => {document.getElementById("output").innerHTML = JSON.stringify(j, null, 2)});

}

export function toggleDarkMode() {
    let darkModeToggle = document.querySelector('#darkmode-toggle');
    let body = document.querySelector('body');

    class userPreferences {
        constructor() {
            this.darkMode = false;
        }
    }

    let prefs = null;
    prefs = JSON.parse(localStorage.getItem('prefs'));
    if (prefs == null) {
        prefs = new userPreferences();
        localStorage.setItem('prefs', JSON.stringify(prefs));
    }

    if (prefs.darkMode) {
        body.classList.add('dark-mode');
        darkModeToggle.checked = true;
    }
}

