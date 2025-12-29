let cardcontainer = document.getElementById('card-container');
let card =[];

async function iniciarBusca() {
   let resposta = await fetch('data.json');
  cardcontainer.innerHTML = '';
   let card = await resposta.json();
   renderizarCard(card);

}
      function renderizarCard(card) {
      for (let card of card) {
       let  article = document.createElement('article');
         article.classList.add('card');
article.innerHTML = `
          <h2>${card.titulo}</h2>
          <p>${card.descricao}</p>
          <p>Estou Curtindo essa imersão do html e css!</p>
          <p>Estou aprendendo muito sobre HTML e CSS.</p>
          <a href="${card.link}" target="_blank">Saiba mais</a>
         <p>Minha 1° Imersão Alura!</p>

         cardcontainer.appendChild(article);
         }