/* 
=========================================================
RELATÓRIO DE AUDITORIA DE CLEAN CODE E SOLID
Auditor: Gustabo Gabriel da Silva Kister

1. O que significa a sigla SRP (Single Responsibility Principle) e por que aplicamos ela hoje?
R: O SRP (Princípio da Responsabilidade Única) determina que cada arquivo, classe ou módulo deve ter apenas uma única razão para mudar. Aplicamos esse princípio hoje para desmembrar o código monolítico ("God Class"), separando a estrutura dos dados, a regra de persistência no LocalStorage e a manipulação do DOM em arquivos distintos, o que aumenta a legibilidade, facilita testes e previne erros em cadeia.

2. Se amanhã o Diretor do Aeroporto pedir para trocar a interface de "Cards" por uma "Tabela de Excel" no HTML, qual NOME DE ARQUIVO exato precisaremos alterar? Por que essa separação evita que a gente estrague o Banco de Dados sem querer?
R: Alteraremos exclusivamente o arquivo 'PainelView.js'. Como a lógica do banco de dados está isolada no 'StorageService.js', qualquer modificação na interface gráfica não interage diretamente com as funções de gravação ou leitura dos dados, eliminando o risco de corromper o LocalStorage durante alterações no layout.

3. Para o código funcionar separado em 4 arquivos, tivemos que usar 'export' e 'import'. O que isso tem a ver com a "Modularização (ES6 Modules)"?
R: A modularização por meio dos ES6 Modules permite dividir um projeto grande em arquivos pequenos e reutilizáveis. O comando 'export' torna públicas apenas as classes ou funções desejadas de um arquivo, enquanto o comando 'import' carrega de forma explícita esses recursos em outros arquivos, evitando a poluição do escopo global de variáveis.
=========================================================
*/

import Voo from './Voo.js';
import { StorageService } from './StorageService.js';
import { PainelView } from './PainelView.js';

document.addEventListener("DOMContentLoaded", () => {
    // Renderiza os voos que já estavam salvos no LocalStorage ao carregar a página
    PainelView.renderizar(StorageService.obterFrota());

    const btnCadastrar = document.getElementById("btnCadastrar");

    if (btnCadastrar) {
        btnCadastrar.addEventListener("click", () => {
            const { codigo, destino } = PainelView.obterDadosFormulario();

            if (!codigo || !destino) {
                alert("Por favor, preencha todos os campos do voo!");
                return;
            }

            // Instancia o modelo
            const novoVoo = new Voo(codigo, destino);

            // Persiste no banco local
            StorageService.salvarVoo(novoVoo);

            // Atualiza a tela e limpa os campos
            PainelView.renderizar(StorageService.obterFrota());
            PainelView.limparFormulario();
        });
    }
});