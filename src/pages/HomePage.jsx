// PÁGINA INICIAL — escolhe a versão certa conforme o tamanho da tela.
// Conceito: renderização condicional + custom hook (useIsDesktop). O design do Stitch tem
// conteúdos diferentes para desktop e mobile, então cada versão é um componente próprio.

import HomeDesktop from '../components/home/HomeDesktop'
import HomeMobile from '../components/home/HomeMobile'
import { useIsDesktop } from '../hooks/useMediaQuery'

export default function HomePage() {
  const isDesktop = useIsDesktop()
  return isDesktop ? <HomeDesktop /> : <HomeMobile />
}
