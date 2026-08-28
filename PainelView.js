
export class PainelView {
    static renderizar(frota) {
        const tela = document.getElementById("telaPainel");
        if (!tela) return;

        tela.innerHTML = "";
        frota.forEach(voo => {
            tela.innerHTML += `<div class="card">✈️ ${voo.codigo} - ${voo.destino}</div>`;
        });
    }

    static obterDadosFormulario() {
        const codigo = document.getElementById("inputCod").value;
        const destino = document.getElementById("inputDest").value;
        return { codigo, destino };
    }

    static limparFormulario() {
        document.getElementById("inputCod").value = "";
        document.getElementById("inputDest").value = "";
    }
}