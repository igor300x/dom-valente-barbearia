// DADOS DO NEGÓCIO (conceito: separar "dados" da "interface").
// Por que isso resolve o problema? Se o telefone ou endereço mudar, você altera em UM único lugar
// e todas as telas já mostram o valor novo.

export const BUSINESS = {
  name: 'Dom Valente',
  slogan: 'Estilo é a sua assinatura.',
  // Número no formato internacional, sem símbolos (exigido pelo link do WhatsApp).
  whatsappNumber: '5511984723190',
  whatsappLabel: '+55 11 98472-3190',
  instagram: '@domvalente.barbearia',
  addressLine1: 'Av. Brig. Faria Lima, 2232 — Jardim Paulistano',
  addressLine2: 'São Paulo, SP (ao lado do Shopping Iguatemi)',
  hours: ['Seg a Sex: 09h às 21h', 'Sábado: 09h às 19h'],
  mapsUrl: 'https://www.google.com/maps/place/Shopping+Center+Iguatemi+S%C3%A3o+Paulo+-+Av.+Brig.+Faria+Lima,+2232+-+Jardim+Paulistano,+S%C3%A3o+Paulo+-+SP,+01451-000/@-23.5769093,-46.6906576,17z/data=!3m1!4b1!4m6!3m5!1s0x94ce576d6dcc234b:0xedbf6c95e0a94f2!8m2!3d-23.5769093!4d-46.6880827!16s%2Fg%2F11c2hfm6cq?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D',
}

// Logo e imagens vindas do design (Stitch).
export const IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrCvGvEYsNSkSx1HqB_bKj_r3Lmswr6EE6Yewj0g8JnVWT7rPJ2lmo5tBHUz7TTL2xVpJl6z8Uy7wXx1h9KWuBPVBg7FWmUqhcjlz9-LIzlnt5x3amKCJDW2mAu8nlhYcObC72bW3OVMBm3RWgEH1qd-_VW2KS86mbxv3AvecSLQUAHLj-w2tS8oZ4eQQRuXu37jbCwxSRo8GaLnMxoxDnfBxTGBOau0L1fpFwzv3kP91vnv9-An2zLYCAi8wzK4',
  hero: 'https://lh3.googleusercontent.com/aida/ALJJyrCzv_TJdviXB1Exf4R10hSTV1w_rJ538JJyDomZEB6giNojS1t5Y8Nvno9n3zXoCJJ9add42f0q3o4mfRzYgLapG2gn2lwkVzvy3yMlOgS3g1rS_RIQAt9jEc5oQpnUHCnlg6yozX2dXrgz6WtxxRG8YRpXERRa3W9xmkQC8sVdhRVKmD6eqTYa1rFCqPE5f2p0qnmS5DWbELmIT5tVobeeOI2bGuZafa50kBt9ZUX6cs99uVc0wDBcKA',
  lounge: 'https://lh3.googleusercontent.com/aida/ALJJyrC-CYBiys8UZ_SQAH8bJikeUQtQGDT2M0omOw8LO-UP6ntIa1IsBMV9x6HcnyluETlPghB744jujxClm7ELMr7mDQDazMnUe_WY0mWBgmNAB4oTPunvRxNBcNbsl4SM-_mKHgtmiARWYu5SqeQgEvaenbCO98Bbwm0IEt334vR8xCvgd7N-ScNMST6HO5KoA2z0AnSwgBlgyfXyaKHVIE-QGuQbTYs2a_9pAdBcn4Xn8tHgVIYEzWDD',
}

// Links de navegação (usados no cabeçalho e no menu mobile).
export const NAV_LINKS = [
  { label: 'Início', to: '/' },
  { label: 'Cortes', to: '/cortes' },
  { label: 'Agendar', to: '/agendar' },
  { label: 'Sobre nós', to: '/sobre' },
]
