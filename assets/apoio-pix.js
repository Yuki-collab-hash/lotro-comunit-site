const dialog = document.getElementById('apoio-pix')
const status = document.getElementById('retorno-pix')

function acompanharPagina() {
  if (location.hash === '#/download') {
    if (!dialog.open) {
      status.textContent = ''
      dialog.showModal()
    }
  } else if (dialog.open) {
    dialog.close()
  }
}

document.getElementById('copiar-pix').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(document.getElementById('chave-pix').textContent)
    status.textContent = 'Chave Pix copiada.'
  } catch {
    status.textContent = 'Selecione o número acima para copiar a chave manualmente.'
  }
})

window.addEventListener('hashchange', acompanharPagina)
acompanharPagina()
