document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('header');

    window.addEventListener('scroll', () => {
        // Déclenche l'effet après 50px de scroll
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
});




// On attend que le DOM soit chargé
document.addEventListener("DOMContentLoaded", () => {
    // On lance nos compteurs ici
    counter("count1", 0, 987, 3000);
    counter("count2", 0, 1475, 2000);
    counter("count3", 0, 300, 3000);
    counter("count4", 0, 1222, 2000);
});

function counter(id, start, monte, duration) {
    let b = document.getElementById(id);
    if (!b) return; // Sécurité si l'ID n'existe pas

    let current = start;
    let range = monte - start;
    let increment = monte > start ? 1 : -1;
    
    // Calcul du step : on divise la durée totale par le nombre d'étapes
    // On s'assure que le step ne soit pas inférieur à 1ms
    let step = Math.abs(Math.floor(duration / range));

    let timer = setInterval(() => {
        current += increment;
        b.textContent = current;
        
        if (current === monte) {
            clearInterval(timer);
        }
    }, step);
}