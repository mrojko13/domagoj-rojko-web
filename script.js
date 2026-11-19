
/* =========================================
   1. PRETRAGA I FILTER EMISIJA
========================================= */

const poljePretrage = document.getElementById("pretragaEmisija");
const filterKategorije = document.getElementById("filterKategorije");

function filtrirajEmisije() {
    const kartice = document.querySelectorAll(".emisije [data-kategorija]");

    const pojam = poljePretrage
        ? poljePretrage.value.toLowerCase().trim()
        : "";

    const kategorija = filterKategorije
        ? filterKategorije.value
        : "sve";

    kartice.forEach(function(kartica) {
        const naslov = kartica.querySelector(".card-title");
        const naziv = naslov ? naslov.textContent.toLowerCase() : "";
        const kategorijaKartice = kartica.dataset.kategorija || "";

        const odgovaraPretrazi = naziv.includes(pojam);
        const odgovaraKategoriji =
            kategorija === "sve" || kategorijaKartice === kategorija;

        kartica.style.display =
            odgovaraPretrazi && odgovaraKategoriji ? "" : "none";
    });
}

if (poljePretrage) {
    poljePretrage.addEventListener("input", filtrirajEmisije);
}

if (filterKategorije) {
    filterKategorije.addEventListener("change", filtrirajEmisije);
}


/* =========================================
   2. GLOBALNA TRAŽILICA
========================================= */

const gumbPretrage = document.querySelector(
    ".navbar .btn-outline-light"
);

const globalnaTražilica = document.getElementById("globalnaTražilica");
const globalniUnos = document.getElementById("globalniUnos");
const rezultatiPretrage = document.getElementById("rezultatiPretrage");

if (gumbPretrage && globalnaTražilica) {
    gumbPretrage.addEventListener("click", function() {
        const trenutnoSkrivena =
            getComputedStyle(globalnaTražilica).display === "none";

        globalnaTražilica.style.display =
            trenutnoSkrivena ? "block" : "none";
    });
}

if (globalniUnos && rezultatiPretrage) {
    globalniUnos.addEventListener("input", function() {
        const pojam = globalniUnos.value.toLowerCase().trim();

        rezultatiPretrage.innerHTML = "";

        if (pojam.length < 2) return;

        const elementi = document.querySelectorAll("h1, h2, h3, p");

        elementi.forEach(function(element) {
            const tekst = element.textContent.trim();

            if (tekst.toLowerCase().includes(pojam) && tekst.length > 0) {
                const rezultat = document.createElement("p");
                rezultat.textContent = tekst;
                rezultatiPretrage.appendChild(rezultat);
            }
        });
    });
}


/* =========================================
   3. GALERIJA – POMICANJE FOTOGRAFIJA
========================================= */

document.addEventListener("DOMContentLoaded", function() {
    const slike = document.querySelectorAll(".galerija-slika");
    const broj = document.getElementById("trenutnaFotografija");
    const lijevo = document.querySelector(".galerija-lijevo");
    const desno = document.querySelector(".galerija-desno");

    if (!slike.length || !broj || !lijevo || !desno) return;

    let aktivna = 0;

    function prikaziSliku(index) {
        slike[aktivna].classList.remove("aktivna");

        aktivna = (index + slike.length) % slike.length;

        slike[aktivna].classList.add("aktivna");
        broj.textContent = aktivna + 1;
    }

    desno.addEventListener("click", function() {
        prikaziSliku(aktivna + 1);
    });

    lijevo.addEventListener("click", function() {
        prikaziSliku(aktivna - 1);
    });
});
