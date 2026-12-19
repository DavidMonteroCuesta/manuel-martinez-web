export const artistUrl = 'https://open.spotify.com/artist/6hHsPFPs8O0jq2HpudqjSR';

export const albums = [
  {
    title: 'Las hojas de otoño',
    year: 2019,
    description: 'Manuel Ibáñez produce estas diez canciones. El piano y la voz comparten el primer plano en «Así me siento», mientras que «Vencer tu miedo» cierra el disco con un riff de guitarra.',
    cover: { src: 'assets/images/las-hojas.jpg' },
    date: '31 de octubre de 2019',
    tracks: [
      { title: 'Andaluza Arabusa', duration: '3:51', spotify: 'track/6iLVWEnlbPimyqXIgn79km' },
      { title: 'Así es mi vida', duration: '3:54', spotify: 'track/5MMrJ4a1VCOeBpcP8RmfS0' },
      { title: 'Así me siento', duration: '4:42', spotify: 'track/5t3jx4d9o9OpStuuXh5mah' },
      { title: 'Aún queda tiempo', duration: '3:48', spotify: 'track/68zqErAS7dABqr5LKZlyAA' },
      { title: 'Campos de refugiados', duration: '3:55', spotify: 'track/1QsLslyTfitmS3DtLu7b35' },
      { title: 'Dígame', duration: '4:11', spotify: 'track/3jMMkC8ZdErbCIGRkdKQta' },
      { title: 'Madre', duration: '4:15', spotify: 'track/2zOuI5OYeHaTxhem9SmgEE' },
      { title: 'Mejor es ser feliz', duration: '3:50', spotify: 'track/7pBayPrcoGmOcstCFu4GFJ' },
      { title: 'Rompiendo el silencio', duration: '4:25', spotify: 'track/2MauaE3LaZapuCWs78qHyD' },
      { title: 'Vencer tu miedo', duration: '4:15', spotify: 'track/3rgUbn05G3XpS5iixdX2a2' }
    ],
    featured: [7, 1, 3, 2, 5],
    platforms: [
      { label: 'Spotify', url: 'https://open.spotify.com/album/3WwWL4WGRlEkkKqVLae9KN' },
      { label: 'Apple Music', url: 'https://music.apple.com/es/album/las-hojas-de-oto%C3%B1o/1767877125' }
    ]
  },
  {
    title: 'En cuerpo y alma',
    year: 1998,
    description: 'El primer disco que Manuel Martínez publicó bajo su nombre reúne doce canciones. De «Volver a verte» a «Si te dicen adiós», el hilo conductor es la memoria de las relaciones personales.',
    cover: { src: 'assets/images/en-cuerpo.jpg' },
    date: '15 de abril de 1998',
    tracks: [
      { title: 'Volver a verte', duration: '4:14', apple: 'en-cuerpo-y-alma/923937980?i=923938040' },
      { title: 'Solo quiero escapar', duration: '4:08', apple: 'en-cuerpo-y-alma/923937980?i=923938041' },
      { title: 'Resulta que', duration: '4:06', apple: 'en-cuerpo-y-alma/923937980?i=923938042' },
      { title: 'Luz del sur', duration: '3:09', apple: 'en-cuerpo-y-alma/923937980?i=923938043' },
      { title: 'Te regalo mi tristeza', duration: '5:00', apple: 'en-cuerpo-y-alma/923937980?i=923938044' },
      { title: 'La cara del mal', duration: '4:00', apple: 'en-cuerpo-y-alma/923937980?i=923938047' },
      { title: 'Como en el invierno', duration: '3:55', apple: 'en-cuerpo-y-alma/923937980?i=923938048' },
      { title: 'Qué está pasando', duration: '3:56', apple: 'en-cuerpo-y-alma/923937980?i=923938049' },
      { title: 'Rumbo al olvido', duration: '4:34', apple: 'en-cuerpo-y-alma/923937980?i=923938050' },
      { title: 'Recuerdos de un niño', duration: '4:09', apple: 'en-cuerpo-y-alma/923937980?i=923938051' },
      { title: 'Con el corazón', duration: '5:23', apple: 'en-cuerpo-y-alma/923937980?i=923938052' },
      { title: 'Si te dicen adiós', duration: '4:59', apple: 'en-cuerpo-y-alma/923937980?i=923938059' }
    ],
    platforms: [
      { label: 'Apple Music', url: 'https://music.apple.com/es/album/en-cuerpo-y-alma/923937980' }
    ]
  }
];

export const singles = [
  { title: 'Madre', note: '18 de octubre de 2019 · Adelanto de Las hojas de otoño',
    cover: { src: 'assets/images/madre.jpg' }, duration: '4:15', spotify: 'album/0n6IjFqegtluuAvzbakcQq' }
];

export const collaborations = [
  { title: 'Perdido en ti', note: '6 de junio de 2025 · Dräko Moragas con Manuel Martínez',
    cover: { src: 'assets/images/perdido.jpg' }, duration: '3:59', spotify: 'track/0ngJC0XYCv2tg6YNO1eFgm' },
  { title: 'Córdoba es la Mezquita', note: '3 de julio de 2015 · Con Ana Vera, David DeMaría, Lin Cortés y otros artistas',
    cover: { src: 'assets/images/cordoba.jpg' }, duration: '5:28', apple: 'c%C3%B3rdoba-es-la-mezquita-single/1012978030?i=1012978051' }
];
