// REGISTRO DE IMAGENS: liga cada endereço remoto (do Stitch) ao nome do arquivo local.
// Por que isso resolve o problema? Os links do Stitch podem expirar ou ser bloqueados.
// Com este registro, o site tenta primeiro o arquivo LOCAL (public/images) e só depois o link remoto.
// Os nomes dos cortes (cut_*.jpg) são os mesmos usados no projeto original do Stitch.

import { IMAGES } from './business.js'
import { SERVICES } from './services.js'
import { TEAM } from './team.js'

const firstName = (fullName) => fullName.split(' ')[0].toLowerCase()

// Lista de pares [endereço remoto, nome do arquivo].
export const IMAGE_FILES = [
  [IMAGES.logo, 'dom-valente-crest.png'],
  [IMAGES.hero, 'hero_interior.jpg'],
  [IMAGES.lounge, 'lounge.jpg'],
  ...SERVICES.map((service) => [service.img, `cut_${service.id}.jpg`]),
  ...TEAM.map((member) => [member.img, `equipe_${firstName(member.name)}.jpg`]),
]

// Versão "dicionário" para busca rápida: { endereçoRemoto: '/images/arquivo.jpg' }.
const LOCAL_PATH_BY_URL = Object.fromEntries(IMAGE_FILES.map(([url, file]) => [url, `/images/${file}`]))

// Devolve a lista de endereços a tentar, em ordem: local primeiro, remoto depois.
export function getImageSources(remoteUrl) {
  const local = LOCAL_PATH_BY_URL[remoteUrl]
  return local ? [local, remoteUrl] : [remoteUrl]
}
