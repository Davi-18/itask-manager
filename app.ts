class App {
    listaTarefa: Tarefa[];
    mainSection: HTMLElement;
    criarTarefaElement: HTMLElement;

    constructor() {
        this.bindMetodos();

        this.listaTarefa = [];
        this.mainSection = document.querySelector("main") as HTMLElement;

        //Extracts the article from template
        let temp = document.querySelector(
            "#criarTarefa",
        ) as HTMLTemplateElement;
        let fragment = temp.content.cloneNode(true) as DocumentFragment;
        this.criarTarefaElement = fragment.firstElementChild as HTMLElement;

        document
            .querySelector(".botaoNovaTarefa")
            ?.addEventListener("click", this.iniciaAdicionarTarefa);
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
        this.criarTarefaElement.querySelector(".deletaTarefa")?.addEventListener("click", this.fecharCriacaoTarefa)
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

            this.fecharCriacaoTarefa();
            this.criarTarefaElement.remove();
        } else {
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
    gerarInstancia(): Tarefa | undefined {
        let inTitulo = this.criarTarefaElement.querySelector(
            ".getTitulo",
        ) as HTMLInputElement;
        let inDescricao = this.criarTarefaElement.querySelector(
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
    }

    //Remove a tarefa da lista e do html da pagina
    deleteTarefa(tarefa: Tarefa) {
        let index = this.listaTarefa.indexOf(tarefa);
        this.listaTarefa.splice(index, 1);

        tarefa.removerTarefa();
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

        let temp = document.getElementById(
            "templateTarefa",
        ) as HTMLTemplateElement;
        let fragment = temp.content.cloneNode(true) as DocumentFragment;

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
