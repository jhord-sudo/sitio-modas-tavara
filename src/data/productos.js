// Los productos de Modas Tavara organizados por categoría. La página de productos se arma
// sola con lo que haya aquí, así que para agregar, quitar o cambiar un producto se modifica
// solo este archivo.

// Las fotos se importan aquí, igual que en una página, para que Astro las optimice.
import fotozapas from '../assets/zapas.jpg';
import fotoropa from '../assets/ropa.jpg';
import fotoreloj from '../assets/reloj.jpg';
import fotoAF from '../assets/AF1B.jpg';
import fotoSS from '../assets/SSK.jpg';
import fotoSB from '../assets/SBOG.jpg';
import fotoDL from '../assets/DLP.jpg';
import fotoMD from '../assets/DN.jpg';
import fotoAB from '../assets/AB.jpg';
import fotoPG from '../assets/PG.jpg';
import fotoVN from '../assets/VN.jpg';
import fotoMS from '../assets/MS.JPG';
import fotoPA from '../assets/PA.jpg';
import fotoFU from '../assets/FU.jpg';
import fotoF9 from '../assets/F9.jpg';
import fotoA1 from '../assets/A1.JPG';
import fotoDW from '../assets/DW.JPG';
import fotoGW from '../assets/GW.JPG';
import fotoMB from '../assets/MB.jpg';
import fotoGC from '../assets/GC.jpg';
import fotoLP from '../assets/LP.jpg';
import fotoNT from '../assets/NT.jpg';
import fotoCP from '../assets/CP.JPG';
import fotoAV from '../assets/AV.JPG';
import fotoWF from '../assets/WF.JPG';
import fotoHB from '../assets/HB.jpg';
import fotoRV from '../assets/RV.JPG';

// Una función recibe un dato y devuelve otro. Esta recibe un precio, como 5, y devuelve cómo se
// escribe en soles, «S/ 5.00». toFixed(2) escribe el número con dos decimales.
export function soles(precio) {
	return 'S/ ' + precio.toFixed(2);
}

// Un arreglo, entre [ ], con un objeto, entre { }, por categoría. Dentro de cada categoría,
// todos los productos tienen los mismos datos con los mismos nombres para volverlos una <Tarjeta />.
export const categorias = [
	{
		id: 'zapatillas-urbanas',
		titulo: 'Zapatillas Urbanas',
		subtitulo: 'Streetwear e íconos clásicos de Nike y Adidas.',
		productos: [
			{
				nombre: "Nike Air Force 1 '07",
				descripcion: 'El estilo urbano clásico en color blanco puro. Combina con todo.',
				precio: 499,
				foto: fotoAF,
				alt: "Zapatillas urbanas Nike Air Force 1 '07 de color blanco con suela gruesa",
			},
			{
				nombre: 'Adidas Superstar II',
				descripcion: 'El icono de la moda callejera con la clásica punta de goma.',
				precio: 399,
				foto: fotoSS,
				alt: 'Zapatillas urbanas Adidas Superstar II con tres franjas laterales y punta de goma',
			},
			{
				nombre: 'Adidas Samba OG',
				descripcion: 'La zapatilla retro de perfil bajo que domina las tendencias actuales.',
				precio: 499,
				foto: fotoSB,
				alt: 'Zapatillas retro Adidas Samba OG de perfil bajo con suela de caucho',
			},
			{
				nombre: 'Nike Dunk Low',
				descripcion: 'Diseño inspirado en el básquetbol clásico, ideal para el día a día.',
				precio: 549,
				foto: fotoDL,
				alt: 'Zapatillas urbanas Nike Dunk Low de caña baja con diseño deportivo clásico',
			},
		],
	},
	{
		id: 'zapatillas-running',
		titulo: 'Zapatillas Running',
		subtitulo: 'Amortiguación y ligereza para entrenar y correr.',
		productos: [
			{
				nombre: 'Nike Air Max Dn',
				descripcion: 'La última tecnología en amortiguación de aire dinámica.',
				precio: 649,
				foto: fotoMD,
				alt: 'Zapatillas de running Nike Air Max Dn con cápsulas de aire visibles en la suela',
			},
			{
				nombre: 'Adidas Adizero Boston 12',
				descripcion: 'Ligeras, rápidas y perfectas para entrenamientos y maratones.',
				precio: 699,
				foto: fotoAB,
				alt: 'Zapatillas de running Adidas Adizero Boston 12 ligeras con suela gruesa',
			},
			{
				nombre: 'Nike Air Zoom Pegasus 40',
				descripcion: 'El caballo de batalla del running: comodidad y durabilidad probada.',
				precio: 529,
				foto: fotoPG,
				alt: 'Zapatillas deportivas Nike Air Zoom Pegasus 40 de malla transpirable y suela amortiguada',
			},
			{
				nombre: 'Puma Velocity Nitro',
				descripcion: 'Máxima respuesta y amortiguación gracias a su espuma con nitrógeno.',
				precio: 499,
				foto: fotoVN,
				alt: 'Zapatillas de running Puma Velocity Nitro con entresuela de espuma acolchada',
			},
		],
	},
	{
		id: 'zapatillas-futbol',
		titulo: 'Zapatillas Fútbol',
		subtitulo: 'Chimpunes y losa para velocidad y control.',
		productos: [
			{
				nombre: 'Nike Mercurial Superfly',
				descripcion: 'Diseñadas para la máxima velocidad y agarre en el campo.',
				precio: 899,
				foto: fotoMS,
				alt: 'Chimpunes de fútbol Nike Mercurial Superfly con cuello alto y tacos para cancha',
			},
			{
				nombre: 'Adidas Predator Accuracy',
				descripcion: 'Control absoluto del balón y precisión en cada tiro.',
				precio: 459,
				foto: fotoPA,
				alt: 'Chimpunes de fútbol Adidas Predator Accuracy con textura superior para control del balón',
			},
			{
				nombre: 'Puma Future Ultimate',
				descripcion: 'Ajuste adaptable y agilidad para los jugadores más creativos.',
				precio: 799,
				foto: fotoFU,
				alt: 'Chimpunes de fútbol Puma Future Ultimate de ajuste ceñido con suela de tacos',
			},
		],
	},
	{
		id: 'relojes',
		titulo: 'Relojes',
		subtitulo: 'Resistencia y puntualidad con Casio y G-Shock.',
		productos: [
			{
				nombre: 'Casio F-91W-1YEG',
				descripcion: 'El clásico digital retro, ligero y resistente al agua.',
				precio: 99,
				foto: fotoF9,
				alt: 'Reloj digital Casio F-91W-1YEG de resina negra con pantalla rectangular retro',
			},
			{
				nombre: 'Casio A168WA',
				descripcion: 'Elegancia vintage en acero inoxidable plateado.',
				precio: 179,
				foto: fotoA1,
				alt: 'Reloj digital Casio A168WA con correa y caja metálica de acero inoxidable plateado',
			},
			{
				nombre: 'G-Shock DW-5600N',
				descripcion: 'Resistencia absoluta a impactos con diseño cuadrado icónico.',
				precio: 449,
				foto: fotoDW,
				alt: 'Reloj digital deportivo G-Shock DW-5600N de caja cuadrada resistente y correa de resina',
			},
			{
				nombre: 'G-Shock GW-M5610U-1ER',
				descripcion: 'Con carga solar y ajuste de hora por radiofrecuencia.',
				precio: 699,
				foto: fotoGW,
				alt: 'Reloj digital G-Shock GW-M5610U-1ER de formato cuadrado con carga solar y correa negra',
			},
		],
	},
	{
		id: 'ropa',
		titulo: 'Ropa Casual y Deportiva',
		subtitulo: "Vístete a la moda con Levi's, Pionier, Gzuck, Norton y Lois.",
		productos: [
			{
				nombre: "Jeans Levi's 501 Original",
				descripcion: 'El jean clásico de corte recto que nunca pasa de moda.',
				precio: 349,
				foto: fotoMB,
				alt: "Pantalón jean clásico Levi's 501 Original de tela denim y corte recto",
			},
			{
				nombre: 'Polos y Casacas Gzuck',
				descripcion: 'Moda skater y urbana con estampados exclusivos y actitud.',
				precio: 120,
				foto: fotoGC,
				alt: 'Prendas urbanas Gzuck con polos y casacas de estilo skater',
			},
			{
				nombre: 'Jeans Pionier y Lois',
				descripcion: 'Corte perfecto, comodidad y durabilidad para el uso diario.',
				precio: 149,
				foto: fotoLP,
				alt: 'Pantalones jeans casuales de las marcas Pionier y Lois en mezclilla resistente',
			},
			{
				nombre: 'Camisas Norton',
				descripcion: 'Estilo casual elegante, ideal para salidas y compromisos.',
				precio: 129,
				foto: fotoNT,
				alt: 'Camisas casuales Norton con botones y corte elegante para caballero',
			},
			{
				nombre: 'Buzos Deportivos Puma y Adidas',
				descripcion: 'Conjuntos completos para entrenar o salir cómodo el fin de semana.',
				precio: 299,
				foto: fotoCP,
				alt: 'Conjuntos de buzos deportivos Puma y Adidas compuestos por casaca y pantalón',
			},
		],
	},
	{
		id: 'lentes',
		titulo: 'Lentes de Sol',
		subtitulo: 'Protección UV y el mejor estilo con Ray-Ban y Oakley.',
		productos: [
			{
				nombre: 'Ray-Ban Aviator Classic',
				descripcion: 'El modelo icónico de gota con montura metálica. Un clásico atemporal.',
				precio: 649,
				foto: fotoAV,
				alt: 'Lentes de sol Ray-Ban Aviator Classic con lunas en forma de gota y montura metálica',
			},
			{
				nombre: 'Ray-Ban Wayfarer',
				descripcion: 'Pasta gruesa y estilo rebelde que marcó la historia de la moda.',
				precio: 599,
				foto: fotoWF,
				alt: 'Lentes de sol Ray-Ban Wayfarer de estilo clásico con montura gruesa de pasta oscura',
			},
			{
				nombre: 'Oakley Holbrook',
				descripcion: 'Diseño americano clásico combinado con tecnología moderna.',
				precio: 549,
				foto: fotoHB,
				alt: 'Lentes de sol Oakley Holbrook con montura cuadrada moderna y lunas oscuras',
			},
			{
				nombre: 'Oakley Radar EV Path',
				descripcion: 'Visión ampliada y protección ideal para ciclismo y running.',
				precio: 799,
				foto: fotoRV,
				alt: 'Lentes de sol deportivos Oakley Radar EV Path con pantalla envolvente de visión ampliada',
			},
		],
	},
];

// Las 3 tarjetas principales que se muestran en la página de inicio.
export const ofrecemos = [
	{
		nombre: 'Zapatillas',
		descripcion: 'Urbanas, deportivas y las últimas novedades.',
		foto: fotozapas,
		alt: 'Sección de zapatillas urbanas y deportivas en Modas Tavara',
	},
	{
		nombre: 'Ropa',
		descripcion: 'Pantalones, casacas, polos y camisas.',
		foto: fotoropa,
		alt: 'Sección de ropa casual y deportiva para caballero en Modas Tavara',
	},
	{
		nombre: 'Accesorios',
		descripcion: 'Relojes de alta resistencia y estilo.',
		foto: fotoreloj,
		alt: 'Sección de relojes y accesorios para caballero en Modas Tavara',
	},
];