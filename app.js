class App {
    constructor() {
        var _a;
        this.bindMetodos();
        this.listaTarefa = [];
        this.mainSection = document.querySelector("main");
        //Extracts the article from template
        let temp = document.querySelector("#criarTarefa");
        let fragment = temp.content.cloneNode(true);
        this.criarTarefaElement = fragment.firstElementChild;
        (_a = document
            .querySelector(".botaoNovaTarefa")) === null || _a === void 0 ? void 0 : _a.addEventListener("click", this.iniciaAdicionarTarefa);
    }
    // Liga as funções usadas em listeneres a instacia da classe para evitar erros de perda de ligação com as propriedades
    bindMetodos() {
        this.iniciaAdicionarTarefa = this.iniciaAdicionarTarefa.bind(this);
        this.criarTarefa = this.criarTarefa.bind(this);
        this.deleteTarefa = this.deleteTarefa.bind(this);
        this.fecharCriacaoTarefa = this.fecharCriacaoTarefa.bind(this);
    }
    //adiciona listener ao botão de adicionar tarefa e coloca os campos a serem preenchidos no html
    iniciaAdicionarTarefa() {
        var _a, _b;
        (_a = this.criarTarefaElement.querySelector(".deletaTarefa")) === null || _a === void 0 ? void 0 : _a.addEventListener("click", this.fecharCriacaoTarefa);
        this.mainSection.appendChild(this.criarTarefaElement);
        (_b = this.criarTarefaElement
            .querySelector(".botaoAdicionarTarefa")) === null || _b === void 0 ? void 0 : _b.addEventListener("click", this.criarTarefa);
    }
    criarTarefa() {
        let tarefa = this.gerarInstancia();
        //se a instancia gerada não for nula inclui a tarefa
        if (tarefa) {
            tarefa.gerarHtml();
            this.mainSection.appendChild(tarefa.getCard());
            this.configurarListeners(tarefa);
            this.listaTarefa.unshift(tarefa);
            this.fecharCriacaoTarefa();
            this.criarTarefaElement.remove();
        }
        else {
            alert("O campo titulo é obrigatorio!");
        }
    }
    //limpa o texto dos inputs e remove o card de criação 
    fecharCriacaoTarefa() {
        this.criarTarefaElement
            .querySelectorAll("input")
            .forEach((input) => (input.value = ""));
        this.criarTarefaElement.remove();
    }
    //gera a instancia caso o titulo não seja nulo
    gerarInstancia() {
        let inTitulo = this.criarTarefaElement.querySelector(".getTitulo");
        let inDescricao = this.criarTarefaElement.querySelector(".getDescricao");
        if (inTitulo.value !== "") {
            return new Tarefa(inTitulo.value, inDescricao.value);
        }
        else {
            return undefined;
        }
    }
    //Adiciona os listeners aos botões gerenciados pela classe app
    configurarListeners(tarefa) {
        var _a;
        (_a = tarefa
            .getCard()
            .querySelector(".deletaTarefa")) === null || _a === void 0 ? void 0 : _a.addEventListener("click", () => {
            this.deleteTarefa(tarefa);
        });
    }
    //Remove a tarefa da lista e do html da pagina
    deleteTarefa(tarefa) {
        let index = this.listaTarefa.indexOf(tarefa);
        this.listaTarefa.splice(index, 1);
        tarefa.removerTarefa();
    }
}
class Tarefa {
    //cria a instancia e gera o html por meior do template
    constructor(titulo, descricao) {
        this.titulo = titulo;
        this.descricao = descricao;
        this.criacao = new Date();
        let temp = document.getElementById("templateTarefa");
        let fragment = temp.content.cloneNode(true);
        this.card = fragment.firstElementChild;
        this.bindMetodos();
    }
    //Liga os metodos dos Listeneres ao this
    bindMetodos() {
        this.mudarEstadoTarefa = this.mudarEstadoTarefa.bind(this);
    }
    //Coloca os dados da tarefa no html do card
    gerarHtml() {
        const descricaoElement = this.card.querySelector(".descricaoTarefa");
        const tituloElment = this.card.querySelector(".tituloTarefa");
        const datahoraElement = this.card.querySelector(".datahoraTarefa");
        const checkConcluida = this.card.querySelector(".checkTarefa");
        if (descricaoElement) {
            descricaoElement.textContent = this.descricao;
        }
        if (tituloElment) {
            tituloElment.textContent = this.titulo;
        }
        if (datahoraElement) {
            datahoraElement.textContent = this.criacao.toLocaleString("pt-br");
        }
        //adiciona um listener para alterar o css quando a tarefa for marcada, os desmarcada como concluida.
        checkConcluida === null || checkConcluida === void 0 ? void 0 : checkConcluida.addEventListener("change", this.mudarEstadoTarefa);
    }
    // Realiza a mudança tirando ou colocando a classe
    mudarEstadoTarefa() {
        this.card.classList.toggle("tarefaConcluida");
    }
    // funções para acesso indireto das variaveis.
    removerTarefa() {
        this.card.remove();
    }
    getCard() {
        return this.card;
    }
    getTitulo() {
        return this.titulo;
    }
    getDescricao() {
        return this.descricao;
    }
    setTitulo(novoTitulo) {
        this.titulo = novoTitulo;
    }
    setDescricao(novaDescricao) {
        this.descricao = novaDescricao;
    }
}
new App();
export {};
//# sourceMappingURL=app.js.map