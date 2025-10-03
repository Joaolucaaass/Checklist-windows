const checkboxes = document.querySelectorAll('.checklist input');
const progresso = document.getElementById('Seu-Progresso');

function atualizarProgresso() {
  const total = checkboxes.length;
  const marcados = document.querySelectorAll('.checklist input:checked').length;
  const porcentagem = Math.round((marcados / total) * 100);
  progresso.textContent = `${porcentagem}% concluído`;
}

checkboxes.forEach(cb => cb.addEventListener('change', atualizarProgresso));
