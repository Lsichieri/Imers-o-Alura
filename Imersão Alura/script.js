function renderizarCard(cards) {
  for (let card of cards) {
    let article = document.createElement('article');
    article.classList.add('card');

    article.innerHTML = `
      
    <img src="${card.imagem}" alt="${card.nome}">
    <h2>${card.nome}</h2>      
      <p>${card.descricao}</p>
      <p>${card.ano}</p>
      <a href="${card.link}">Mais informações</a>,
    
      img src="${card.imagem}" alt="${card.nome}">
 <h2>${card.nome}</h2>      <
      <p>${card.descricao}</p>
      <p>${card.ano}</p>
      <a href="${card.link}">Mais informações</a>,
   
      <img src="${card.imagem}" alt="${card.nome}">
      <h2>${card.nome}</h2>      
      <p>${card.descricao}</p>
      <p>${card.ano}</p>,
      <a href="${card.link}">Mais informações</a>,

      <img src="${card.imagem}" alt="${card.nome}">      
<h2>${card.nome}</h2>      
      <p>${card.descricao}</p>
      <p>${card.ano}</p>
      <a href="${card.link}">Mais informações</a>,
    `;
    ninja-Cards.appendChild(article);
  }
}