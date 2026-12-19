export const tourLogo = {
  src: 'assets/images/logos/logo-manuel-horizontal.jpg',
  width: 1600, height: 379, alt: 'Manuel Martínez'
};

// Para publicar una actuación se necesitan published: true y un cartel local válido.
// El estado vacío no indica disponibilidad. La URL permite consultar la venta.
export const concerts = [
  {
    date: '2027-03-06', city: 'Ávila', province: 'Ávila', region: 'Castilla y León',
    venue: 'Palacio de Congresos Lienzo Norte', time: '20:00',
    published: true, poster: 'assets/images/carteles/20270306.webp',
    ticketUrl: 'https://lienzonorte.es/manuel-martinez-medina-azahara',
    status: ''
  },
  {
    date: '2027-04-30', city: 'Granada', province: 'Granada', region: 'Andalucía',
    venue: 'Teatro Caja Granada', time: '21:00',
    published: true, poster: 'assets/images/carteles/20270430.webp',
    ticketUrl: 'https://entradas.cajagranadafundacion.es/selection/event/date?productId=10230426345458&gtmStepTracking=true',
    status: ''
  },
  {
    date: '2027-05-08', city: 'Oviedo', province: 'Asturias', region: 'Principado de Asturias',
    venue: 'Espacio Nazaret', time: '20:00',
    published: true, poster: 'assets/images/carteles/20270508.webp',
    ticketUrl: 'https://www.musikaze.net/web/?menu=1162&pagina=entradas&item=64548&siteID=espacionazaret',
    status: ''
  },
  {
    date: '2027-06-05', city: 'Fuengirola', province: 'Málaga', region: 'Andalucía',
    venue: 'Marenostrum Fuengirola · Escenario Fundación Unicaja', time: '16:00',
    published: true, poster: 'assets/images/carteles/20270605.webp',
    ticketUrl: 'https://marenostrumfuengirola.com/eventos/festival-de-rock-marenostrum-fuengirola/',
    status: ''
  },
  {
    date: '2027-06-19', city: 'Sanlúcar de Barrameda', province: 'Cádiz', region: 'Andalucía',
    venue: 'Buque La Pepa', time: '',
    published: true, poster: 'assets/images/carteles/20270619.webp',
    ticketUrl: 'https://padelarcos.janto.es/espectaculo/manuel-martinez-una-leyenda-del-rock-andaluz-comienza-una-nueva-historia/MANUELM27',
    status: ''
  },
  {
    date: '2027-09-25', city: 'Salamanca', province: 'Salamanca', region: 'Castilla y León',
    venue: 'Palacio de Congresos', time: '21:00',
    published: true, poster: 'assets/images/carteles/20270925.webp',
    ticketUrl: 'https://www.giglon.com/todos?idEvent=manuel-martinez-medina-azahara',
    status: ''
  },
  {
    date: '2027-10-02', city: 'Arganda del Rey', province: 'Madrid', region: 'Comunidad de Madrid',
    venue: 'Teatro Casablanca', time: '21:00',
    published: true, poster: 'assets/images/carteles/20271002.webp',
    ticketUrl: 'https://www.giglon.com/todos?idEvent=manuel-martinez-medina-azahara-en-concierto',
    status: ''
  },
  {
    date: '2027-10-16', city: 'Barcelona', province: 'Barcelona', region: 'Cataluña',
    venue: 'Sala Apolo - Empremtes', time: '20:00',
    published: true, poster: 'assets/images/carteles/20271016.webp',
    ticketUrl: 'https://tickets.oneboxtds.com/empremtes/select/3045336',
    status: ''
  }
];
