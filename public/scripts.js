const pokemonName = document.querySelector('.pokemon_nome');
const pokemonNumber = document.querySelector('.pokemon_numero');
const pokemonImage = document.querySelector('.pokemon_imagem');

const form = document.querySelector('.form');
const input = document.querySelector('.input_pesquisa');
const btnPrev = document.querySelector('.btn-prev');
const btnNext = document.querySelector('.btn-next');
const btnDetalhes = document.getElementById('btnDetalhes');

const modalDetalhes = document.getElementById('modalDetalhes');
const btnFecharDetalhes = document.getElementById('btnFecharDetalhes');
const btnOuvirGrito = document.getElementById('btnOuvirGrito');
const btnToggleTime = document.getElementById('btnToggleTime');

const modalTime = document.getElementById('modalTime');
const btnAbrirTime = document.getElementById('btnAbrirTime');
const btnFecharTime = document.getElementById('btnFecharTime');
const contadorTime = document.getElementById('contadorTime');
const listaTime = document.getElementById('listaTime');

let searchPokemon = 1;
let pokemonAtual = null;

let cryLatest = null;
let cryLegacy = null;
let usarLegacy = false;
let audioAtual = null;

const CORES_TIPOS = { // TODOS OS TIPOS DE POKEMON
  normal: '#9ca3af',
  fire: '#ef4444',
  water: '#3b82f6',
  electric: '#eab308',
  grass: '#22c55e',
  ice: '#06b6d4',
  fighting: '#b91c1c',
  poison: '#a855f7',
  ground: '#d97706',
  flying: '#6366f1',
  psychic: '#ec4899',
  bug: '#84cc16',
  rock: '#78716c',
  ghost: '#7e22ce',
  dragon: '#4f46e5',
  dark: '#374151',
  steel: '#64748b',
  fairy: '#f472b6'
};

const CHAVE_TIME = 'pokedex_meu_time';

const carregarTime = () => {
  try {
    return JSON.parse(localStorage.getItem(CHAVE_TIME)) || [];
  } catch {
    return [];
  }
};

const salvarTime = (time) => {
  localStorage.setItem(CHAVE_TIME, JSON.stringify(time));
  contadorTime.textContent = time.length;
};

const atualizarBotaoTime = () => {
  if (!pokemonAtual) return;
  const time = carregarTime();
  const estaNoTime = time.some((p) => p.id === pokemonAtual.id);
  btnToggleTime.classList.toggle('ativo', estaNoTime);
  btnToggleTime.textContent = estaNoTime ? '✓ Remover do Time' : '⭐ Adicionar ao Time';
};

const fetchPokemon = async (pokemon) => { // retorno do pokemon
  const resposta = await fetch(`/api/pokemon/${encodeURIComponent(pokemon)}`);
  if (resposta.ok) {
    return await resposta.json();
  }
  return null;
};

const renderPokemon = async (pokemon) => { // faz o tratamento de erro se a API demorar um pouquinho
  pokemonName.textContent = 'Carregando...';
  pokemonNumber.textContent = '';
  pokemonImage.style.display = 'none';

  const data = await fetchPokemon(pokemon);

  if (data) {
    pokemonAtual = data;
    searchPokemon = data.id;

    pokemonName.textContent = data.name;
    pokemonNumber.textContent = data.id;

    cryLatest = data.cries?.latest || null;
    cryLegacy = data.cries?.legacy || null;

    pokemonImage.src = data.sprites.animado || data.sprites.estatico || data.sprites.oficial; // tratamento de erro pra pokemon com animacao estatica
    pokemonImage.style.display = 'block';

    input.value = '';
    atualizarBotaoTime();
  } else {
    pokemonAtual = null;
    cryLatest = null;
    cryLegacy = null;
    pokemonName.textContent = 'Não encontrado';
    pokemonNumber.textContent = '';
    pokemonImage.style.display = 'none';
  }
};

const tocarGrito = () => {
  const link = usarLegacy ? (cryLegacy || cryLatest) : (cryLatest || cryLegacy); // os tipos
  if (!link) return;

  if (audioAtual) {
    audioAtual.pause(); 
    audioAtual.currentTime = 0;
  }

  audioAtual = new Audio(link);
  audioAtual.volume = 0.3;
  audioAtual.play().catch((erro) => console.log('Erro ao tocar áudio:', erro));
};

const abrirModalDetalhes = () => {
  if (!pokemonAtual) return;

  document.getElementById('modalImagem').src =
    pokemonAtual.sprites.oficial || pokemonAtual.sprites.estatico || pokemonAtual.sprites.animado;
  document.getElementById('modalNumero').textContent = `#${String(pokemonAtual.id).padStart(3, '0')}`;
  document.getElementById('modalNome').textContent = pokemonAtual.name;
  document.getElementById('modalAltura').textContent = `${(pokemonAtual.height / 10).toFixed(1)} m`;
  document.getElementById('modalPeso').textContent = `${(pokemonAtual.weight / 10).toFixed(1)} kg`;
  document.getElementById('modalHabilidades').textContent = pokemonAtual.abilities.join(', ');

  const tiposContainer = document.getElementById('modalTipos');
  tiposContainer.innerHTML = pokemonAtual.types
    .map(
      (tipo) =>
        `<span class="tipo-badge" style="background-color: ${CORES_TIPOS[tipo] || '#4b5563'}">${tipo}</span>`
    )
    .join('');

  const statsContainer = document.getElementById('modalStats');
  statsContainer.innerHTML = pokemonAtual.stats
    .map((stat) => {
      const largura = Math.min((stat.valor / 180) * 100, 100);
      return `
        <div class="stat-linha">
          <span class="stat-nome">${stat.nome.replace('special-', 'sp. ')}</span>
          <span>${stat.valor}</span>
          <div class="stat-barra-fundo">
            <div class="stat-barra-preenchimento" style="width: ${largura}%"></div>
          </div>
        </div>
      `;
    })
    .join('');

  atualizarBotaoTime();
  modalDetalhes.classList.add('aberto');
};

const renderTime = () => {
  const time = carregarTime();
  contadorTime.textContent = time.length;

  if (time.length === 0) {
    listaTime.innerHTML = '<p style="grid-column: 1 / -1; color: #9ca3af;">Seu time está vazio. Abra os detalhes de um Pokémon para adicionar!</p>';
    return;
  }

  listaTime.innerHTML = time
    .map(
      (p) => `
      <div class="time-item">
        <img src="${p.sprite}" alt="${p.name}" onclick="selecionarDoTime(${p.id})">
        <p>${p.name}</p>
        <button type="button" class="btn-remover-time" onclick="removerDoTime(${p.id})">Remover</button>
      </div>
    `
    )
    .join('');
};

// esquema de time
window.selecionarDoTime = (id) => {
  modalTime.classList.remove('aberto');
  renderPokemon(id);
};

window.removerDoTime = (id) => {
  const novoTime = carregarTime().filter((p) => p.id !== id);
  salvarTime(novoTime);
  renderTime();
  atualizarBotaoTime();
};

form.addEventListener('submit', (event) => {
  event.preventDefault();
  renderPokemon(input.value.toLowerCase());
});

btnPrev.addEventListener('click', () => {
  if (searchPokemon > 1) {
    searchPokemon -= 1;
    renderPokemon(searchPokemon);
  }
});

btnNext.addEventListener('click', () => {
  searchPokemon += 1;
  renderPokemon(searchPokemon);
});

pokemonImage.addEventListener('click', tocarGrito);
btnOuvirGrito.addEventListener('click', tocarGrito);

btnDetalhes.addEventListener('click', abrirModalDetalhes);
btnFecharDetalhes.addEventListener('click', () => modalDetalhes.classList.remove('aberto'));
modalDetalhes.addEventListener('click', (e) => {
  if (e.target === modalDetalhes) modalDetalhes.classList.remove('aberto');
});

btnToggleTime.addEventListener('click', () => {
  if (!pokemonAtual) return;
  const time = carregarTime();
  const indice = time.findIndex((p) => p.id === pokemonAtual.id);

  if (indice >= 0) {
    time.splice(indice, 1);
  } else {
    if (time.length >= 6) {
      alert('Seu time já tem 6 Pokémon! Remova um antes de adicionar outro.');
      return;
    }
    time.push({
      id: pokemonAtual.id,
      name: pokemonAtual.name,
      sprite: pokemonAtual.sprites.estatico || pokemonAtual.sprites.oficial
    });
  }

  salvarTime(time);
  atualizarBotaoTime();
});

btnAbrirTime.addEventListener('click', () => {
  renderTime();
  modalTime.classList.add('aberto');
});
btnFecharTime.addEventListener('click', () => modalTime.classList.remove('aberto'));
modalTime.addEventListener('click', (e) => {
  if (e.target === modalTime) modalTime.classList.remove('aberto');
});

document.addEventListener('keydown', (e) => {
  if (e.target === input) return;
  if (e.key.toLowerCase() === 'l') {
    usarLegacy = !usarLegacy;
    console.log(usarLegacy ? 'Modo: legacy (8 bits)' : 'Modo: latest (limpo)');
  }
});

contadorTime.textContent = carregarTime().length;
renderPokemon(searchPokemon);