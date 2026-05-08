$(document).ready(function () {

    // Carousel
    $('#carousel-imagens').slick({
        autoplay: true,
        autoplaySpeed: 2000,
        arrows: false,
        dots: true
    });

    // Máscara telefone
    $('#telefone').mask('(00) 00000-0000', {
        placeholder: '(DDD) 12345-6789'
    });

    // Máscara CPF
    $('#cpf').mask('000.000.000-00', {
        placeholder: '123.456.789-00'
    });

    // Máscara CEP
    $('#cep').mask('00000-000', {
        placeholder: '12345-678'
    });

    // Validação
    $('#form').validate({

        rules: {

            nome: {
                required: true
            },

            email: {
                required: true,
                email: true
            },

            telefone: {
                required: true
            },

            cpf: {
                required: true
            },

            endereco: {
                required: true
            },

            cep: {
                required: true
            }
        },

        messages: {

            nome: {
                required: 'Por favor, insira seu nome'
            },

            email: {
                required: 'Por favor, insira seu e-mail',
                email: 'Insira um e-mail válido'
            },

            telefone: {
                required: 'Por favor, insira seu telefone'
            },

            cpf: {
                required: 'Por favor, insira seu CPF'
            },

            endereco: {
                required: 'Por favor, insira seu endereço'
            },

            cep: {
                required: 'Por favor, insira seu CEP'
            }
        },

        submitHandler: function (form) {

            alert(
                "Sua requisição foi enviada para análise, parabéns pela aquisição!"
            );

            form.reset();
        },

        invalidHandler: function (event, validator) {

            alert(
                "Por favor, preencha os campos corretamente para prosseguir!"
            );
        }
    });

});