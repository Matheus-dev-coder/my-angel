

const envelope = document.getElementById('envelope')
const botao = document.getElementById('abrirCarta')
const carta = document.getElementById('carta')
const fecharCarta = document.getElementById('fecharCarta')
const conteudo = document.querySelector('.conteudo')

const introducao = document.getElementById('introducao')
const entrarSite = document.getElementById('entrarSite')

entrarSite.addEventListener('click', function() {
    introducao.classList.add('saindo')

    document.body.classList.add('site-ativo')
})

// Abrir a carta
botao.addEventListener('click', function() {

    envelope.classList.add('aberto')

    botao.style.display = 'none'

    setTimeout(function() {
        conteudo.classList.add('carta-visivel')
        carta.style.display = 'flex'
    }, 700)

})

// Fechar a carta
fecharCarta.addEventListener('click', function() {

    carta.style.display = 'none'

    conteudo.classList.remove('carta-visivel')

    envelope.classList.remove('aberto')

    botao.style.display = 'inline-block'

})

