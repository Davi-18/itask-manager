class App {
    constructor() {
        var _a;
        this.bindMetodos();
        //adicionado para evitar duas tarefas sendo editadas ao mesmo tempo
        this.indexEmEdicao = null;
        this.listaTarefa = [];
        this.mainSection = document.querySelector("main");
        //Extracts the article from template
        const temp = document.querySelector("#criarTarefa");
        let fragment = temp.content.cloneNode(true);
        this.criarTarefaElement = fragment.firstElementChild;
        //gera um novo node para edição evitando problema de conflito entre os listeners
        fragment = temp.content.cloneNode(true);
        this.editarTarefaElement = fragment.firstElementChild;
        (_a = document
            .querySelector(".botaoNovaTarefa")) === null || _a === void 0 ? void 0 : _a.addEventListener("click", this.iniciaAdicionarTarefa);
    }
    // Liga as funções usadas em listeneres a instacia da classe para evitar erros de perda de ligação com as propriedades
    bindMetodos() {
        this.iniciaAdicionarTarefa = this.iniciaAdicionarTarefa.bind(this);
        this.criarTarefa = this.criarTarefa.bind(this);
        this.deleteTarefa = this.deleteTarefa.bind(this);
        this.regerarCriacaoTarefa = this.regerarCriacaoTarefa.bind(this);
        this.iniciaEdicaoTarefa = this.iniciaEdicaoTarefa.bind(this);
        this.editaTarefa = this.editaTarefa.bind(this);
    }
    //adiciona listener ao botão de adicionar tarefa e coloca os campos a serem preenchidos no html
    iniciaAdicionarTarefa() {
        var _a, _b;
        (_a = this.criarTarefaElement
            .querySelector(".deletaTarefa")) === null || _a === void 0 ? void 0 : _a.addEventListener("click", this.regerarCriacaoTarefa);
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
            this.regerarCriacaoTarefa();
        }
        else {
            alert("O campo titulo é obrigatorio!");
        }
    }
    // Gera outro card de criação evitando conflitos de listeners e limpando inputs
    regerarCriacaoTarefa() {
        this.criarTarefaElement.remove();
        const temp = document.querySelector("#criarTarefa");
        let fragment = temp.content.cloneNode(true);
        this.criarTarefaElement = fragment.firstElementChild;
    }
    //gera a instancia caso o titulo não seja nulo
    gerarInstancia() {
        const inTitulo = this.criarTarefaElement.querySelector(".getTitulo");
        const inDescricao = this.criarTarefaElement.querySelector(".getDescricao");
        if (inTitulo.value !== "") {
            return new Tarefa(inTitulo.value, inDescricao.value);
        }
        else {
            return undefined;
        }
    }
    //Adiciona os listeners aos botões gerenciados pela classe app
    configurarListeners(tarefa) {
        var _a, _b;
        (_a = tarefa
            .getCard()
            .querySelector(".deletaTarefa")) === null || _a === void 0 ? void 0 : _a.addEventListener("click", () => {
            this.deleteTarefa(tarefa);
        });
        (_b = tarefa
            .getCard()
            .querySelector(".editaTarefa")) === null || _b === void 0 ? void 0 : _b.addEventListener("click", () => {
            this.iniciaEdicaoTarefa(tarefa);
        });
    }
    //Remove a tarefa da lista e do html da pagina
    deleteTarefa(tarefa) {
        let index = this.listaTarefa.indexOf(tarefa);
        this.listaTarefa.splice(index, 1);
        tarefa.removerTarefa();
    }
    //cria novo card de edição para evitar interferencias
    regerarEdicaoTarefa() {
        const temp = document.querySelector("#criarTarefa");
        let fragment = temp.content.cloneNode(true);
        this.editarTarefaElement = fragment.firstElementChild;
    }
    //Permite editar o titulo e a descrição de uma tarefa
    iniciaEdicaoTarefa(tarefa) {
        var _a, _b;
        let index = this.listaTarefa.indexOf(tarefa);
        //Verifica se tem alguma tarefa sendo editada, se tiver cacela-a antes de comçar a editar a proxima 
        if (this.indexEmEdicao !== null && this.indexEmEdicao !== index) {
            this.cancelarEdicao(this.indexEmEdicao);
        }
        this.indexEmEdicao = index;
        this.regerarEdicaoTarefa();
        this.setValoresParaInputs((_a = this.listaTarefa[index]) === null || _a === void 0 ? void 0 : _a.getTitulo(), (_b = this.listaTarefa[index]) === null || _b === void 0 ? void 0 : _b.getDescricao());
        this.configurarListenersEdicao(index);
        this.trocaTarefaPorEdicao(tarefa);
    }
    //Coloca o titulo e a descrição atuais pre-preenchidos
    setValoresParaInputs(titulo, descricao) {
        //somente executa caso titulo e descrição não seja nulos (segurança do typescript)
        if (titulo && descricao !== undefined) {
            const inTitulo = this.editarTarefaElement.querySelector(".getTitulo");
            const inDescricao = this.editarTarefaElement.querySelector(".getDescricao");
            inTitulo.value = titulo;
            inDescricao.value = descricao;
        }
    }
    //Coloca os listeneres da janela de edição
    configurarListenersEdicao(index) {
        var _a, _b;
        (_a = this.editarTarefaElement
            .querySelector(".botaoAdicionarTarefa")) === null || _a === void 0 ? void 0 : _a.addEventListener("click", () => {
            this.editaTarefa(index);
        });
        (_b = this.editarTarefaElement
            .querySelector(".deletaTarefa")) === null || _b === void 0 ? void 0 : _b.addEventListener("click", () => {
            this.cancelarEdicao(index);
        });
    }
    //Encontra o html da tarefa para colocar na mesma posição o card de edição
    trocaTarefaPorEdicao(tarefa) {
        const todasTarefas = this.mainSection.querySelectorAll(".tarefa");
        const tarefaHtml = Array.from(todasTarefas).find((element) => {
            const datahora = element.querySelector(".datahoraTarefa");
            return (datahora === null || datahora === void 0 ? void 0 : datahora.textContent) === tarefa.getDataHora();
        });
        tarefaHtml === null || tarefaHtml === void 0 ? void 0 : tarefaHtml.replaceWith(this.editarTarefaElement);
    }
    //fecha edição sem concluir
    cancelarEdicao(index) {
        var _a;
        let htmlTarefa = (_a = this.listaTarefa[index]) === null || _a === void 0 ? void 0 : _a.getCard();
        this.editarTarefaElement.replaceWith(htmlTarefa);
        this.regerarEdicaoTarefa();
        this.indexEmEdicao = null;
    }
    //Conclui edição
    editaTarefa(index) {
        var _a, _b, _c, _d;
        const inTitulo = this.editarTarefaElement.querySelector(".getTitulo");
        const inDescricao = this.editarTarefaElement.querySelector(".getDescricao");
        //atualiza somente se o titulo for valido
        if (inTitulo.value !== "") {
            (_a = this.listaTarefa[index]) === null || _a === void 0 ? void 0 : _a.setTitulo(inTitulo.value);
            (_b = this.listaTarefa[index]) === null || _b === void 0 ? void 0 : _b.setDescricao(inDescricao.value);
            (_c = this.listaTarefa[index]) === null || _c === void 0 ? void 0 : _c.gerarHtml();
            const htmlTarefa = (_d = this.listaTarefa[index]) === null || _d === void 0 ? void 0 : _d.getCard();
            //verifica se é nulo pela segurança do typescript e troca o card de edição pelo novo html da tarefa
            if (htmlTarefa) {
                this.editarTarefaElement.replaceWith(htmlTarefa);
                this.regerarEdicaoTarefa();
                this.indexEmEdicao = null;
            }
        }
        else {
            alert("O campo titulo é obrigatorio!");
        }
    }
}
class Tarefa {
    //cria a instancia e gera o html por meior do template
    constructor(titulo, descricao) {
        this.titulo = titulo;
        this.descricao = descricao;
        this.criacao = new Date();
        const temp = document.getElementById("templateTarefa");
        const fragment = temp.content.cloneNode(true);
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
    getDataHora() {
        return this.criacao.toLocaleString("pt-br");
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