class App {
    listaTarefa: Tarefa[];
    mainSection: HTMLElement;
    criarTarefaElement: HTMLElement;
    editarTarefaElement: HTMLElement;
    indexEmEdicao: number | null;

    constructor() {
        this.bindMetodos();
        //adicionado para evitar duas tarefas sendo editadas ao mesmo tempo
        this.indexEmEdicao = null;

        this.listaTarefa = [];
        this.mainSection = document.querySelector("main") as HTMLElement;

        //Extracts the article from template
        const temp = document.querySelector(
            "#criarTarefa",
        ) as HTMLTemplateElement;
        let fragment = temp.content.cloneNode(true) as DocumentFragment;
        this.criarTarefaElement = fragment.firstElementChild as HTMLElement;
        //gera um novo node para edição evitando problema de conflito entre os listeners
        fragment = temp.content.cloneNode(true) as DocumentFragment;
        this.editarTarefaElement = fragment.firstElementChild as HTMLElement;

        document
            .querySelector(".botaoNovaTarefa")
            ?.addEventListener("click", this.iniciaAdicionarTarefa);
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
        this.criarTarefaElement
            .querySelector(".deletaTarefa")
            ?.addEventListener("click", this.regerarCriacaoTarefa);
        this.mainSection.appendChild(this.criarTarefaElement);
        this.criarTarefaElement
            .querySelector(".botaoAdicionarTarefa")
            ?.addEventListener("click", this.criarTarefa);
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
        } else {
            alert("O campo titulo é obrigatorio!");
        }
    }
    // Gera outro card de criação evitando conflitos de listeners e limpando inputs
    regerarCriacaoTarefa() {
        this.criarTarefaElement.remove();
        const temp = document.querySelector(
            "#criarTarefa",
        ) as HTMLTemplateElement;
        let fragment = temp.content.cloneNode(true) as DocumentFragment;
        this.criarTarefaElement = fragment.firstElementChild as HTMLElement;
    }
    //gera a instancia caso o titulo não seja nulo
    gerarInstancia(): Tarefa | undefined {
        const inTitulo = this.criarTarefaElement.querySelector(
            ".getTitulo",
        ) as HTMLInputElement;
        const inDescricao = this.criarTarefaElement.querySelector(
            ".getDescricao",
        ) as HTMLInputElement;
        if (inTitulo.value !== "") {
            return new Tarefa(inTitulo.value, inDescricao.value);
        } else {
            return undefined;
        }
    }
    //Adiciona os listeners aos botões gerenciados pela classe app
    configurarListeners(tarefa: Tarefa) {
        tarefa
            .getCard()
            .querySelector(".deletaTarefa")
            ?.addEventListener("click", () => {
                this.deleteTarefa(tarefa);
            });
        tarefa
            .getCard()
            .querySelector(".editaTarefa")
            ?.addEventListener("click", () => {
                this.iniciaEdicaoTarefa(tarefa);
            });
    }

    //Remove a tarefa da lista e do html da pagina
    deleteTarefa(tarefa: Tarefa) {
        let index = this.listaTarefa.indexOf(tarefa);
        this.listaTarefa.splice(index, 1);

        tarefa.removerTarefa();
    }
    //cria novo card de edição para evitar interferencias
    regerarEdicaoTarefa() {
        const temp = document.querySelector(
            "#criarTarefa",
        ) as HTMLTemplateElement;
        let fragment = temp.content.cloneNode(true) as DocumentFragment;
        this.editarTarefaElement = fragment.firstElementChild as HTMLElement;
    }
    //Permite editar o titulo e a descrição de uma tarefa
    iniciaEdicaoTarefa(tarefa: Tarefa) {
        let index = this.listaTarefa.indexOf(tarefa);
        //Verifica se tem alguma tarefa sendo editada, se tiver cacela-a antes de comçar a editar a proxima 
        if(this.indexEmEdicao !== null && this.indexEmEdicao !== index){
            this.cancelarEdicao(this.indexEmEdicao);
        }

        this.indexEmEdicao = index;
        
        this.regerarEdicaoTarefa();
        this.setValoresParaInputs(
            this.listaTarefa[index]?.getTitulo(),
            this.listaTarefa[index]?.getDescricao(),
        );

        this.configurarListenersEdicao(index);

        this.trocaTarefaPorEdicao(tarefa);
    
    }

    //Coloca o titulo e a descrição atuais pre-preenchidos
    setValoresParaInputs(
        titulo: string | undefined,
        descricao: string | undefined,
    ) {
        //somente executa caso titulo e descrição não seja nulos (segurança do typescript)
        if (titulo && descricao !== undefined) {
            const inTitulo = this.editarTarefaElement.querySelector(
                ".getTitulo",
            ) as HTMLInputElement;
            const inDescricao = this.editarTarefaElement.querySelector(
                ".getDescricao",
            ) as HTMLInputElement;
            inTitulo.value = titulo;
            inDescricao.value = descricao;
        }
    }
    //Coloca os listeneres da janela de edição
    configurarListenersEdicao(index: number) {
        this.editarTarefaElement
            .querySelector(".botaoAdicionarTarefa")
            ?.addEventListener("click", () => {
                this.editaTarefa(index);
            });
        this.editarTarefaElement
            .querySelector(".deletaTarefa")
            ?.addEventListener("click", () => {
                this.cancelarEdicao(index);
            });
    }
    //Encontra o html da tarefa para colocar na mesma posição o card de edição
    trocaTarefaPorEdicao(tarefa: Tarefa) {
        const todasTarefas = this.mainSection.querySelectorAll(".tarefa");

        const tarefaHtml = Array.from(todasTarefas).find((element) => {
            const datahora = element.querySelector(".datahoraTarefa");
            return datahora?.textContent === tarefa.getDataHora();
        });
        tarefaHtml?.replaceWith(this.editarTarefaElement);
    }
    //fecha edição sem concluir
    cancelarEdicao(index: number) {
        let htmlTarefa = this.listaTarefa[index]?.getCard() as HTMLElement;
        this.editarTarefaElement.replaceWith(htmlTarefa);
        this.regerarEdicaoTarefa();
        this.indexEmEdicao = null;
    }
    //Conclui edição
    editaTarefa(index: number) {
        const inTitulo = this.editarTarefaElement.querySelector(
            ".getTitulo",
        ) as HTMLInputElement;
        const inDescricao = this.editarTarefaElement.querySelector(
            ".getDescricao",
        ) as HTMLInputElement;
        //atualiza somente se o titulo for valido
        if (inTitulo.value !== "") {
            this.listaTarefa[index]?.setTitulo(inTitulo.value);
            this.listaTarefa[index]?.setDescricao(inDescricao.value);
            this.listaTarefa[index]?.gerarHtml();
            const htmlTarefa = this.listaTarefa[
                index
            ]?.getCard() as HTMLElement;

            //verifica se é nulo pela segurança do typescript e troca o card de edição pelo novo html da tarefa
            if (htmlTarefa) {
                this.editarTarefaElement.replaceWith(htmlTarefa);
                this.regerarEdicaoTarefa();
                this.indexEmEdicao = null;
            }
        } else {
            alert("O campo titulo é obrigatorio!");
        }
    }
}

class Tarefa {
    titulo: string;
    descricao: string;
    criacao: Date;
    card: HTMLElement;

    //cria a instancia e gera o html por meior do template
    constructor(titulo: string, descricao: string) {
        this.titulo = titulo;
        this.descricao = descricao;
        this.criacao = new Date();

        const temp = document.getElementById(
            "templateTarefa",
        ) as HTMLTemplateElement;
        const fragment = temp.content.cloneNode(true) as DocumentFragment;

        this.card = fragment.firstElementChild as HTMLElement;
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
        checkConcluida?.addEventListener("change", this.mudarEstadoTarefa);
    }
    // Realiza a mudança tirando ou colocando a classe
    mudarEstadoTarefa() {
        this.card.classList.toggle("tarefaConcluida");
    }
    // funções para acesso indireto das variaveis.

    removerTarefa() {
        this.card.remove();
    }
    getCard(): HTMLElement {
        return this.card;
    }
    getTitulo(): string {
        return this.titulo;
    }
    getDataHora() {
        return this.criacao.toLocaleString("pt-br");
    }
    getDescricao(): string {
        return this.descricao;
    }
    setTitulo(novoTitulo: string) {
        this.titulo = novoTitulo;
    }
    setDescricao(novaDescricao: string) {
        this.descricao = novaDescricao;
    }
}

new App();
