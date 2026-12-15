const menu = document.querySelector('.menu-navegacao');

if (menu) {
    menu.addEventListener('click', (evento) => {
        const link = evento.target.closest('a[href^="#"]');
        const teclaModificadora = evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey;

        if (!link || !menu.open || teclaModificadora) {
            return;
        }

        const destino = document.querySelector(link.hash);
        const botaoFechar = menu.querySelector('[data-bs-dismiss="drawer"]');

        if (!destino || !botaoFechar) {
            return;
        }

        evento.preventDefault();

        menu.addEventListener('hidden.bs.drawer', () => {
            window.location.hash = link.hash;
            destino.setAttribute('tabindex', '-1');
            destino.focus({ preventScroll: true });
        }, { once: true });

        botaoFechar.click();
    });
}

const formulario = document.querySelector('#form-contato');

if (formulario) {
    const MINIMO_CARACTERES = 20;

    const campoNome = formulario.querySelector('#nome');
    const campoEmail = formulario.querySelector('#email');
    const campoMensagem = formulario.querySelector('#mensagem');
    const campoLgpd = formulario.querySelector('#lgpd');
    const campos = [campoNome, campoEmail, campoMensagem, campoLgpd];

    const contador = formulario.querySelector('#contador-mensagem');
    const sucesso = formulario.querySelector('#sucesso');

    function atualizarContador() {
        const total = campoMensagem.value.trim().length;
        const palavra = total === 1 ? 'caractere' : 'caracteres';

        contador.textContent = total + ' ' + palavra + ' (mínimo: ' + MINIMO_CARACTERES + ')';
        contador.classList.toggle('contador-ok', total >= MINIMO_CARACTERES);
    }

    function obterErro(campo) {
        if (campo === campoLgpd) {
            return campo.checked ? '' : 'Marque esta opção para autorizar o uso dos seus dados.';
        }

        const valor = campo.value.trim();

        if (valor === '') {
            if (campo === campoNome) return 'Campo obrigatório. Informe o seu nome.';
            if (campo === campoEmail) return 'Campo obrigatório. Informe o seu e-mail.';
            return 'Campo obrigatório. Escreva a sua mensagem.';
        }

        if (campo === campoEmail && campo.validity.typeMismatch) {
            return 'E-mail inválido. Use o formato nome@exemplo.com.';
        }

        if (campo === campoMensagem && valor.length < MINIMO_CARACTERES) {
            return 'A mensagem precisa ter pelo menos ' + MINIMO_CARACTERES + ' caracteres.';
        }

        return '';
    }

    function mostrarErro(campo, texto) {
        const erro = document.getElementById('erro-' + campo.id);
        erro.textContent = texto;

        if (texto) {
            campo.setAttribute('aria-invalid', 'true');
        } else {
            campo.removeAttribute('aria-invalid');
        }
    }

    campoMensagem.addEventListener('input', atualizarContador);

    campos.forEach((campo) => {
        campo.addEventListener('input', () => {
            sucesso.textContent = '';

            if (campo.getAttribute('aria-invalid') === 'true') {
                mostrarErro(campo, obterErro(campo));
            }
        });
    });

    formulario.addEventListener('submit', (evento) => {
        evento.preventDefault();

        let primeiroComErro = null;

        campos.forEach((campo) => {
            const erro = obterErro(campo);
            mostrarErro(campo, erro);

            if (erro && !primeiroComErro) {
                primeiroComErro = campo;
            }
        });

        if (primeiroComErro) {
            primeiroComErro.focus();
            return;
        }

        const nome = campoNome.value.trim();

        formulario.reset();
        atualizarContador();
        sucesso.textContent = 'Obrigado(a), ' + nome + '! Sua mensagem foi enviada.';
    });
}
