$(document).ready(function () {
    // NAVEGAÇÃO ENTRE AS ABAS
    $("#myTab a").on("click", function (e) {
        e.preventDefault();

        var destino = $(this).attr("href");
        if (!destino || !$(destino).length) return;

        $("#myTab li").removeClass("active");
        $(this).parent("li").addClass("active");

        $(".tab-content > .tab-pane").removeClass("active in");
        $(destino).addClass("active in");
    });

    // GALERIA DE FOTOS
    var imagens = $(".gallery-image img");
    var popup = $(".popup");
    var imagemAmpliada = popup.find(".large-image");
    var nomeImagem = popup.find(".image-name");
    var indicador = popup.find(".index");

    var indiceAtual = 0;
    var totalImagens = imagens.length;

    function mostrarImagem(indice) {
        if (!totalImagens) return;

        indiceAtual = (indice + totalImagens) % totalImagens;
        var imagem = imagens.eq(indiceAtual);

        imagemAmpliada.attr("src", imagem.attr("src"));
        imagemAmpliada.attr("alt", imagem.attr("alt") || "Fotografia ampliada");
        nomeImagem.text(imagem.attr("alt") || "Fotografia " + (indiceAtual + 1));
        indicador.text((indiceAtual + 1) + " / " + totalImagens);
    }

    function abrirImagem(indice) {
        mostrarImagem(indice);
        popup.addClass("active");
        $("body").css("overflow", "hidden");
    }

    function fecharImagem() {
        popup.removeClass("active");
        $("body").css("overflow", "");
    }

    imagens.each(function (indice) {
        $(this).on("click", function () {
            abrirImagem(indice);
        });
    });

    popup.find(".close-btn").on("click", function (e) {
        e.stopPropagation();
        fecharImagem();
    });

    popup.find(".right-arrow").on("click", function (e) {
        e.stopPropagation();
        mostrarImagem(indiceAtual + 1);
    });

    popup.find(".left-arrow").on("click", function (e) {
        e.stopPropagation();
        mostrarImagem(indiceAtual - 1);
    });

    popup.on("click", function (e) {
        if ($(e.target).is(".popup")) fecharImagem();
    });

    // NAVEGAÇÃO PELO TECLADO
    $(document).on("keydown", function (e) {
        if (!popup.hasClass("active")) return;

        if (e.key === "Escape") fecharImagem();
        if (e.key === "ArrowRight") mostrarImagem(indiceAtual + 1);
        if (e.key === "ArrowLeft") mostrarImagem(indiceAtual - 1);
    });
});
