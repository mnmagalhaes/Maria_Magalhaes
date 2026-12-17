document.querySelectorAll("[data-contact-form]").forEach((form) => {

    form.addEventListener("submit", () => {

        const message = [

            `Olá, Maria! Meu nome é ${form.querySelector("#contact-name").value}.`,

            `Meu e-mail: ${form.querySelector("#contact-email").value}.`,

            `Serviço que desejo: ${form.querySelector("#contact-service").value}.`

        ].join("\n");

 

        form.elements.namedItem("text").value = message;

    });

});