// Banco de dados falso: array de músicas
// Cada objeto tem: titulo, artista e capaUrl
const musicas = [
  { titulo: 'Aurora', artista: 'Luz e Som', capaUrl: 'https://picsum.photos/seed/aurora/200' },
  { titulo: 'Noite Clara', artista: 'Estúdio Azul', capaUrl: 'https://picsum.photos/seed/noite/200' },
  { titulo: 'Ritmo Urbano', artista: 'Beatmakers', capaUrl: 'https://picsum.photos/seed/ritmo/200' },
  { titulo: 'Maré', artista: 'Ondas', capaUrl: 'https://picsum.photos/seed/mare/200' }
];

// Função que renderiza o array 'musicas' dentro da div #lista-de-musicas
function renderizarMusicas(){
  const container = document.getElementById('lista-de-musicas');
  if(!container) return;
  container.innerHTML = '';

  musicas.forEach(m => {
    const card = document.createElement('article');
    card.className = 'musica-card';

    const img = document.createElement('img');
    img.className = 'capa';
    img.alt = `${m.titulo} - capa`;
    img.src = m.capaUrl;

    const info = document.createElement('div');
    info.className = 'info';

    const titulo = document.createElement('h4');
    titulo.className = 'titulo';
    titulo.textContent = m.titulo;

    const artista = document.createElement('p');
    artista.className = 'artista';
    artista.textContent = m.artista;

    const btn = document.createElement('button');
    btn.className = 'play-btn';
    btn.type = 'button';
    btn.textContent = '▶ Tocar';
    btn.addEventListener('click', ()=>{
      // Simula tocar a música: apenas um alert educativo
      alert(`Tocando: ${m.titulo} — ${m.artista}`);
    });

    info.appendChild(titulo);
    info.appendChild(artista);

    card.appendChild(img);
    card.appendChild(info);
    card.appendChild(btn);

    container.appendChild(card);
  });
}

// Executa ao carregar
document.addEventListener('DOMContentLoaded', ()=>{
  renderizarMusicas();
});

/*
  Perguntas sugeridas ao Copilot (comentadas no código):
  // Copilot, o que esta regra 'display: flex' faz?
  // Copilot, por que você usou uma tag '<section>' aqui?

  Explicações inseridas como comentários:
  - 'display: flex' transforma um container em um flexbox onde os itens filhos podem ser alinhados facilmente em um eixo (horizontal ou vertical). Isso facilita alinhamento e espaçamento sem usar floats.
  - A tag <section> é semântica e agrupa conteúdo relacionado; melhora acessibilidade e SEO.
*/
