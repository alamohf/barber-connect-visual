/**
 * Catálogo de cortes da Bancada Visual (dado estático, sem estado de UI).
 * Substitui o contexto de estilos herdado do protótipo. As fotos ficam em public/images/haircuts/<id>.jpg.
 */
export interface CorteCatalogo {
  id: string;
  nome: string;
  descricao: string;
  imagem: string;
}

export const CORTES_CATALOGO: readonly CorteCatalogo[] = [
  { id: 'fade', nome: 'Degradê', descricao: 'Corte com transição suave', imagem: '/images/haircuts/fade.jpg' },
  { id: 'social', nome: 'Social', descricao: 'Corte clássico e elegante', imagem: '/images/haircuts/social.jpg' },
  { id: 'undercut', nome: 'Undercut', descricao: 'Laterais raspadas, topo longo', imagem: '/images/haircuts/undercut.jpg' },
  { id: 'buzz', nome: 'Máquina Zero', descricao: 'Corte rente uniforme', imagem: '/images/haircuts/buzz.jpg' },
  { id: 'pompadour', nome: 'Pompadour', descricao: 'Volume no topo', imagem: '/images/haircuts/pompadour.jpg' },
  { id: 'crew', nome: 'Crew Cut', descricao: 'Corte militar moderno', imagem: '/images/haircuts/crew.jpg' },
];

export const nomeDoCorte = (id: string): string => CORTES_CATALOGO.find((c) => c.id === id)?.nome ?? id;
