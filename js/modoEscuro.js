(function () {
    const root = document.documentElement;

    function temaAtual() {
        try {
            const salvo = localStorage.getItem('theme');
            if (salvo) return salvo;
        } catch (e) {}
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    function aplicar(tema) {
        root.dataset.theme = tema;
        document.querySelectorAll('#theme-toggle').forEach(function (btn) {
            btn.textContent = tema === 'dark' ? '☀️' : '🌙';
        });
    }

    aplicar(temaAtual());

    document.addEventListener('click', function (e) {
        if (!e.target.closest('#theme-toggle')) return;
        const novo = root.dataset.theme === 'dark' ? 'light' : 'dark';
        aplicar(novo);
        try { localStorage.setItem('theme', novo); } catch (err) {}
    });
})();