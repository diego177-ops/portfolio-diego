document.getElementById("btnWhatsapp").addEventListener("click", () => {

    // Número ofuscado
    const segredo = "NTUxNDk5Nzg2NzAzMA==";

    // Decodificando o número
    const telefone = atob(segredo);

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const mensagem = document.getElementById("mensagem").value;

    const texto =
`Olá, meu nome é ${nome}
Email: ${email}

${mensagem}`;

    const url =
`https://wa.me/${telefone}?text=${encodeURIComponent(texto)}`;

    window.open(url, "_blank");
});