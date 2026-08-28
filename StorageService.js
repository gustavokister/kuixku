
export class StorageService {
    static obterFrota() {
        return JSON.parse(localStorage.getItem("frota")) || [];
    }

    static salvarVoo(voo) {
        const frota = this.obterFrota();
        frota.push(voo);
        localStorage.setItem("frota", JSON.stringify(frota));
        console.log("Voo salvo no banco de dados local.");
    }
}