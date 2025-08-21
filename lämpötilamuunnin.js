
function muunnaLampotila() {
    const lampotilaSyote = document.getElementById("lampotilaSyote").value.trim();
    const lampotila = parseFloat(lampotilaSyote);
    const muunnos = document.getElementById("muunnos").value;
    const desimaalivalinta = document.querySelector('input[name="desimaalit"]:checked');
    const tulosElementti = document.getElementById("tulos");


    tulosElementti.textContent = "";

    if (lampotilaSyote === "" || isNaN(lampotila)) {
        tulosElementti.textContent = "Anna kelvollinen lämpötila";
        return;
    }

    if (!desimaalivalinta) {
        tulosElementti.textContent = "valitse desimaalien määrä";
        return;
    }

    const desimaalit = parseInt(desimaalivalinta.value);
    let tulos = 0;
    let yksikko = "";

    if ((muunnos === "c2f" && lampotila < -273.15) ||
        (muunnos === "f2c" && lampotila < -459.67)) {
        tulosElementti.textContent = "Lämpötila ei voi olla alle absoluuttisen nollapisteen";
        return;
    }

    if (muunnos == "c2f") {
        tulos = (lampotila * 9/5) + 32;
        yksikko = "°F";
        tulosElementti.textContent = `${lampotila} °C = ${tulos.toFixed(desimaalit)} ${yksikko}`;
    } else if (muunnos == "f2c") {
        tulos = (lampotila - 32) * 5 / 9;
        yksikko = "°C";
        tulosElementti.textContent = `${lampotila} °F = ${tulos.toFixed(desimaalit)} ${yksikko}`;
    }
}