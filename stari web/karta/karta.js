
const regijeNaKarti = document.querySelectorAll("#glazbenaKarta .glazbena-regija");
const gumbiRegija = document.querySelectorAll(".regija-izbornik");

const podaciRegija = {
    sredisnja: "Središnja Hrvatska",
    slavonija: "Slavonija, Baranja i Srijem",
    medimurje: "Međimurje i Podravina",
    zagorje: "Hrvatsko zagorje i Prigorje",
    lika: "Lika i Gorski kotar",
    istra: "Istra i Primorje",
    dalmacija: "Dalmacija"
};

function odaberiRegiju(id) {
    const naziv = podaciRegija[id];

    if (!naziv) return; 
    
    const panel = document.getElementById("opisPodrucja");

if (panel.classList.contains("vidljivo") &&
    panel.dataset.regija === id) {
    panel.classList.remove("vidljivo");
    panel.dataset.regija = "";
    return;
}

panel.classList.add("vidljivo");
panel.dataset.regija = id;

    regijeNaKarti.forEach(function(regija) {
        regija.classList.toggle("aktivna", regija.id === id);
    });

    gumbiRegija.forEach(function(gumb) {
        gumb.classList.toggle("aktivna", gumb.dataset.podrucje === id);
    });

    document.querySelector("#opisPodrucja h2").textContent = naziv;

    document.getElementById("tradicija").textContent =
        "Ovdje ćemo predstaviti glazbenu tradiciju područja: " + naziv + ".";

    document.getElementById("instrumenti").textContent =
        "Ovdje ćemo predstaviti instrumente ovog područja.";

    document.getElementById("pjesme").textContent =
        "Ovdje ćemo predstaviti odabrane pjesme ovog područja.";

    document.getElementById("obicaji").textContent =
        "Ovdje ćemo predstaviti glazbene običaje ovog područja.";
}

regijeNaKarti.forEach(function(regija) {
    regija.addEventListener("click", function() {
        odaberiRegiju(regija.id);
    });
});

gumbiRegija.forEach(function(gumb) {
    gumb.addEventListener("click", function() {
        odaberiRegiju(gumb.dataset.podrucje);
    });
});
