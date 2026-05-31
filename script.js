const deployLogs = document.getElementById("deployLogs");
const logsContainer = document.getElementById("logsContainer");


function addLog(container, mensagem) {
    const log = document.createElement("p");


    const hora = new Date().toLocaleTimeString();


    log.innerHTML = `[${hora}] ${mensagem}`;


    container.prepend(log);
}


function fazerDeploy() {
    const status = document.getElementById("deployStatus");


    status.innerText = "Realizando Deploy...";
    status.classList.remove("online");
    status.classList.add("deploying");


    addLog(deployLogs, "Iniciando deploy da doceria...");


    setTimeout(() => {
        status.innerText = "Sistema Online";
        status.classList.remove("deploying");
        status.classList.add("online");


        addLog(deployLogs, "Deploy concluído com sucesso!");
    }, 3000);
}


function gerarLog() {
    const mensagens = [
        "Pedido enviado com sucesso ",
        "Novo cliente conectado ",
        "Cupcake atualizado ",
        "Bolo atualizado",
        "Cookie atualizado",
        "Algodão doce atualizado",
        "Erro recuperado automaticamente ",
        "Servidor funcionando normalmente "
    ];


    const aleatorio =
        mensagens[Math.floor(Math.random() * mensagens.length)];


    addLog(logsContainer, aleatorio);
}


function atualizarMetricas() {
    const cpu = Math.floor(Math.random() * 100);
    const mem = Math.floor(Math.random() * 100);
    const net = Math.floor(Math.random() * 100);


    document.getElementById("cpuBar").style.width = cpu + "%";
    document.getElementById("memBar").style.width = mem + "%";
    document.getElementById("netBar").style.width = net + "%";
}


setInterval(atualizarMetricas, 2000);


function verificarSaude() {
    const healths = document.querySelectorAll(".health");
    const mensagem = document.getElementById("healthMessage");


    let sistemaOk = true;


    healths.forEach(item => {
        const ok = Math.random() > 0.2;


        if (ok) {
            item.classList.remove("error");
            item.classList.add("ok");
        } else {
            item.classList.remove("ok");
            item.classList.add("error");
            sistemaOk = false;
        }
    });


    if (sistemaOk) {
        mensagem.innerText = "Todos os sistemas funcionando ";
    } else {
        mensagem.innerText = "Alguns serviços apresentam falhas ";
    }
}


atualizarMetricas();
verificarSaude();