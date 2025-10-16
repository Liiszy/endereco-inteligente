document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("form-endereco");
    const cep = document.getElementById("cep");
    const logradouro = document.getElementById("logradouro");
    const numero = document.getElementById("numero");
    const uf = document.getElementById("uf");

    // Formatar CEP automaticamente
    cep.addEventListener("input", () => {
        cep.value = cep.value.replace(/\D/g, ""); // Remove tudo que não for número
        if (cep.value.length > 5) {
            cep.value = cep.value.replace(/^(\d{5})(\d)/, "$1-$2");
        }
    });

    // Converter UF para maiúsculo
    uf.addEventListener("input", () => {
        uf.value = uf.value.toUpperCase();
    });

    // Validar formulário
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        // Valida CEP
        const cepRegex = /^\d{5}-\d{3}$/;
        if (!cepRegex.test(cep.value)) {
            alert("CEP inválido. Formato correto: 00000-000");
            return;
        }

        // Valida Logradouro
        if (logradouro.value.length < 5) {
            alert("Logradouro deve ter pelo menos 5 caracteres.");
            return;
        }

        // Valida Número
        if (!/^\d+$/.test(numero.value)) {
            alert("Número deve conter apenas dígitos.");
            return;
        }

        // Valida UF
        if (!/^[A-Z]{2}$/.test(uf.value)) {
            alert("UF inválido. Deve conter 2 letras maiúsculas.");
            return;
        }

        // Se tudo estiver válido
        alert("Endereço cadastrado com sucesso!");
        form.reset();
    });
});
