
document.addEventListener("DOMContentLoaded", function () {

    const botoesFiltro = document.querySelectorAll(".filtros button");
    const projetos = document.querySelectorAll(".proj");

    botoesFiltro.forEach(function (botao) {

        botao.addEventListener("click", function () {

            botoesFiltro.forEach(function (b) {
                b.classList.remove("on");
            });

            botao.classList.add("on");

            const filtroSelecionado = botao.dataset.f;

            projetos.forEach(function (projeto) {

                const categoria = projeto.dataset.t;

                if (filtroSelecionado === "todos" || categoria === filtroSelecionado) {
                    projeto.hidden = false;
                } else {
                    projeto.hidden = true;
                }

            });

        });

    });

    projetos.forEach(function (projeto) {

        const janela = projeto.querySelector("dialog");
        const botaoDetalhes = projeto.querySelector(".card .btn:not(.acessar)");
        const botaoFechar = projeto.querySelector(".fechar");

        if (!janela || !botaoDetalhes) return;

        botaoDetalhes.addEventListener("click", function (e) {
            e.stopPropagation();
            janela.showModal();
            document.body.style.overflow = "hidden";
        });

        if (botaoFechar) {
            botaoFechar.addEventListener("click", function () {
                janela.close();
            });
        }

        janela.addEventListener("click", function (e) {
            if (e.target === janela) {
                janela.close();
            }
        });

        janela.addEventListener("close", function () {
            document.body.style.overflow = "";
        });

    });

    const zoom = document.getElementById("zoom");

    if (zoom) {

        const zoomImg = zoom.querySelector("img");
        const botaoFecharZoom = zoom.querySelector(".zfechar");

        document.querySelectorAll(".prints img").forEach(function (img) {

            img.addEventListener("click", function () {

                zoomImg.src = img.src;
                zoomImg.alt = img.alt;

                zoom.showModal();
                document.body.style.overflow = "hidden";

            });

        });

        zoom.addEventListener("click", function (e) {
            if (e.target === zoom) {
                zoom.close();
            }
        });

        if (botaoFecharZoom) {
            botaoFecharZoom.addEventListener("click", function () {
                zoom.close();
            });
        }

        zoom.addEventListener("close", function () {
            document.body.style.overflow = "";
        });

    }

});
