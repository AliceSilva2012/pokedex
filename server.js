const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 2800;

app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

const cachePokemon = new Map(); //pra nao buscar toda vez que o projeto abre, mas ter um cache salvo

app.get('/api/pokemon/:nomeOuId', async (req, res) => {
  const termo = req.params.nomeOuId.toLowerCase().trim(); //barra de pesquisa

  if (cachePokemon.has(termo)) {
    return res.json(cachePokemon.get(termo)); //retorna de novo em JSON
  }

  try {
    const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(termo)}`);

    if (!resposta.ok) {
      return res.status(404).json({ erro: 'Pokémon não encontrado' });
    }

    const data = await resposta.json();

    const pokemon = { // vai buscar tudo isso
      id: data.id,
      name: data.name,
      height: data.height,
      weight: data.weight,
      types: data.types.map((t) => t.type.name),
      abilities: data.abilities.map((a) => a.ability.name),
      stats: data.stats.map((s) => ({
        nome: s.stat.name,
        valor: s.base_stat
      })),
      sprites: {
        animado: data.sprites?.versions?.['generation-v']?.['black-white']?.animated?.front_default || null,
        estatico: data.sprites?.front_default || null,
        oficial: data.sprites?.other?.['official-artwork']?.front_default || null
      },
      cries: {
        latest: data.cries?.latest || null,
        legacy: data.cries?.legacy || null
      }
    };

    cachePokemon.set(String(data.id), pokemon);
    cachePokemon.set(data.name.toLowerCase(), pokemon);

    res.json(pokemon);
  } catch (erro) {
    console.error('Erro na PokéAPI:', erro);
    res.status(500).json({ erro: 'Erro interno ao consultar a PokéAPI' });
  }
});

app.listen(PORT, () => {
  console.log(`Pokédex rodando em http://localhost:${PORT}`);
});