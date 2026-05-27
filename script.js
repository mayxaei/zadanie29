function oblicz() {
    let rozmiarPizzy = parseInt(document.forms.formularz.rozmiar.value);
    let ser = parseInt(document.forms.formularz.ser.checked);
    let pieczarki = parseInt(document.forms.formularz.pieczarki.checked);
    let szynka = parseInt(document.forms.formularz.szynka.checked);
    let oliwki = parseInt(document.forms.formularz.oliwki.checked);
    let iloscPizz = document.forms.formularz.ilosc.value;
    let adresDostawy = document.forms.formularz.ilosc.value;
    let wynik = document.getElementById("wynik");

    if (iloscPizz < 0 || adresDostawy == null) {
        wynik.innerHTML = "Błąd. Sprawdź wprowadzoną ilość pizz i adres dostawy.";
    } else {
        let cena = (rozmiarPizzy + ser + pieczarki + szynka + oliwki) * iloscPizz;
        wynik.innerHTML = "Twoje zamówienie kosztuje" + cena + "zł, dostarczymy je pod adres " + adresDostawy;
    }
}