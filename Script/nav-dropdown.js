// Artify Studios · Header: menús desplegables
// Escritorio: se abren con CSS (hover / foco de teclado).
// Aquí: flecha en móvil, tecla Esc y clic fuera.
document.addEventListener('DOMContentLoaded', function () {
    var subs = document.querySelectorAll('.nav-modern .has-sub');
    if (!subs.length) { return; }

    function closeAll(except) {
        subs.forEach(function (li) {
            if (li === except) { return; }
            li.classList.remove('is-open');
            var b = li.querySelector('.sub-toggle');
            if (b) { b.setAttribute('aria-expanded', 'false'); }
        });
    }

    subs.forEach(function (li) {
        var btn = li.querySelector('.sub-toggle');
        if (!btn) { return; }
        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            var open = !li.classList.contains('is-open');
            closeAll(li);
            li.classList.toggle('is-open', open);
            btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
    });

    document.addEventListener('click', function (e) {
        if (!e.target.closest || !e.target.closest('.has-sub')) { closeAll(); }
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            closeAll();
            if (document.activeElement && document.activeElement.closest && document.activeElement.closest('.has-sub')) {
                document.activeElement.blur();
            }
        }
    });
});
