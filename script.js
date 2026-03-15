
function run(id) {
    const val = document.getElementById('in' + id).value;
    const target = document.getElementById('box' + id);

    // Az "animation" tulajdonságot állítjuk be a beírt szövegre
    target.style.animation = val;
}

