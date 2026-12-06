// Capas animadas (motion) dos cases, em loop. Arquivos em public/videos/:
// <slug>.mp4 (capa do case), <slug>-card.mp4 (card da grade, com a arte menor
// para caber no recorte quadrado) e <slug>-poster.webp (quadro com a arte completa, usado
// antes do vídeo carregar e para quem prefere menos movimento).
export const coverVideos: Record<string, { alt: string; altEn?: string }> = {
  sabores: { alt: 'Cartazes dos festivais do Sabores de Curitiba em três colunas que deslizam, com um festival diferente no centro a cada parada', altEn: 'Sabores de Curitiba festival posters in three sliding columns, with a different festival in the center at each stop' },
  artta: { alt: 'Três peças da marca Artta subindo uma depois da outra sobre o fundo azul', altEn: 'Three Artta brand pieces rising one after another on a blue background' },
  duo: { alt: 'Logo da Duo Garage em movimento: uma porta de garagem sobe e revela a marca', altEn: 'Duo Garage logo in motion: a garage door rises and reveals the brand' },
  thalles: { alt: 'Cards da Thalles em movimento: o logo se monta, o texto entra e a flecha sobe', altEn: 'Thalles cards in motion: the logo assembles, the text comes in and the arrow rises' },
  sba: { alt: 'Logo do Grupo SBA em movimento: os dois anéis se desenham como um traço e se unem, e as letras se escrevem ao lado', altEn: 'Grupo SBA logo in motion: the two rings draw themselves as a single stroke and join, and the letters write themselves alongside' },
  riverside: { alt: 'Logo da Riverside em movimento: as linhas de construção se desenham, as letras sobem e o fundo passa do azul ao laranja', altEn: 'Riverside logo in motion: the construction lines draw themselves, the letters rise and the background shifts from blue to orange' },
  fense: { alt: 'Logo da Fense em movimento: o F ganha volume e o nome entra ao lado', altEn: 'Fense logo in motion: the F gains volume and the name comes in alongside' },
};
