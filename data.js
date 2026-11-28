// Contenido del portafolio. Para agregar un trabajo, copia un bloque { ... } dentro del grupo que quieras.
// Tipos: "as" = pieza con galería (ArtStation), "yt" = video de YouTube (solo el ID), "tt" = video de TikTok o Drive con miniatura.
const AS = 'https://www.artstation.com/artwork/';
const IMG = 'https://cdna.artstation.com/p/assets/';
const IMGB = 'https://cdnb.artstation.com/p/assets/';
const OLD = 'https://idaniel343.github.io/DANIEL_JAUREGUI_VIDEO_EDITOR_PORTFOLIO/img/';
const TT = 'https://www.tiktok.com/@reach_343/video/';
const DR = id => 'https://drive.google.com/file/d/' + id + '/view';

window.PERFIL = {
  nombre: 'Daniel Jauregui',
  completo: 'Carlos Daniel Ramírez Jauregui',
  lugar: 'Zapopan, México',
  artstation: 'https://www.artstation.com/daniel3436',
  tiktok: 'https://www.tiktok.com/@reach_343',
  cv: 'https://drive.google.com/uc?export=download&id=1FCqv2ly5UFlFghwkSrNQEAzZUncCJSUa',
  hero: IMGB + 'images/images/088/114/115/large/daniel-343-zeta-halo-screen-saver-ma-mesa-de-trabajo-1.jpg?1781130527'
};

window.SECCIONES = [
{
  id: 'animacion', nombre: 'Animación', color: '#38b6ff',
  intro: 'Animación de personajes y objetos en 3D y 2D: principios de animación en Maya, Blender y Adobe Animate.',
  grupos: [
    { titulo: 'Animación 3D y 2D', items: [
      { tipo: 'as', t: 'Animación Tridimensional Vol. 1', d: 'Actividades de la asignatura de Animación Tridimensional: principios de la animación en un entorno 3D con Autodesk Maya.', sw: 'Maya', url: AS + 'dyE21J',
        c: IMG + 'covers/images/098/861/486/large/daniel-343-daniel-343-arst-portada-academica-maya.webp?1778251899',
        g: [IMG + 'images/images/098/861/364/original/daniel-343-ezgif-551e10205d8148f3.gif?1778251596', IMGB + 'images/images/098/861/129/original/daniel-343-juguito.gif?1778251011', IMG + 'images/images/098/861/360/original/daniel-343-ezgif-5f7a9965b7a9f61e.gif?1778251592'] },
      { tipo: 'as', t: 'Animación Vectorial Vol. 1', d: 'Actividades de la asignatura de Animación Vectorial: principios de la animación en 2D con Adobe Animate.', sw: 'Animate', url: AS + 'lGJBWG',
        c: IMGB + 'covers/images/099/849/803/large/daniel-343-daniel-343-arst-portada-academica.webp?1781136306',
        g: [IMGB + 'images/images/098/859/113/original/daniel-343-arcos-anim3d-drj.gif?1778246227', IMGB + 'images/images/098/859/119/original/daniel-343-brinquito-zorro.gif?1778246243', IMGB + 'images/images/098/859/205/original/daniel-343-plataformas-changuito-1.gif?1778246483'] }
    ]},
    { titulo: 'Cortos y making of', items: [
      { tipo: 'tt', t: 'Mi primera animación: Golem', d: 'Making of de mi primera animación con los Golems.', img: OLD + 'primera-animacion.jpg', url: TT + '7489940379731496198', v: '1.4K' },
      { tipo: 'tt', t: 'Despídete Bien: Los Mesoneros', d: 'Making of del lyric video animado.', img: OLD + 'making-despidete.jpg', url: TT + '7489161446740249861', v: '7.8K' },
      { tipo: 'tt', t: 'Halo M6D: el arma más icónica', d: 'Video animado sobre la pistola M6D.', img: OLD + 'arma-iconica.jpg', url: TT + '7261705288275725574', v: '269K' }
    ]}
  ]
},
{
  id: 'modelado', nombre: 'Modelado y rigging', color: '#8bbe44',
  intro: 'Personajes modulares con rigging, vehículos, objetos y escultura digital en Blender.',
  grupos: [
    { titulo: 'Personajes y rigging', items: [
      { tipo: 'as', t: 'Jefe Maestro (Zeta Halo)', d: 'Modelos modulares del Jefe Maestro para ser personajes jugables en Zeta Halo, con opciones de armadura y colores.', sw: 'Blender', url: AS + '6L50rx',
        c: IMGB + 'images/images/088/114/115/large/daniel-343-zeta-halo-screen-saver-ma-mesa-de-trabajo-1.jpg?1781130527',
        g: [IMGB + 'images/images/088/114/109/large/daniel-343-zeta-halo-desierto-mab.jpg?1747466082', IMG + 'images/images/088/114/112/large/daniel-343-zeta-halo-rescue-team-ma.jpg?1747466101', IMGB + 'images/images/088/114/099/large/daniel-343-117-wireframe-front-ma.jpg?1747466006'] },
      { tipo: 'as', t: 'Elites (Zeta Halo)', d: 'Elites modulares para ser personajes jugables y enemigos en Zeta Halo, con opciones de personalización.', sw: 'Blender', url: AS + 'lG8QoV',
        c: IMG + 'images/images/088/114/302/large/daniel-343-zeta-halo-elite-ma.jpg?1781130458',
        g: [IMG + 'images/images/088/114/280/large/daniel-343-elite-ma.jpg?1747467019', IMG + 'images/images/088/114/272/large/daniel-343-elite-asesinato-m-ma.jpg?1747466981', IMGB + 'images/images/088/114/293/large/daniel-343-elite-wireframe-front-ma.jpg?1747467079'] },
      { tipo: 'as', t: 'Golems', d: 'Modelos para el mundo medieval de GOLEM: diseño de personajes, modelado, texturizado y rigging.', sw: 'Blender', url: AS + 'lG8Q2k',
        c: IMGB + 'covers/images/088/113/869/large/daniel-343-daniel-343-golem-artstation.jpg?1747465199',
        g: [IMG + 'images/images/088/113/646/large/daniel-343-golems-mini-golem-ma.jpg?1747464485', IMGB + 'images/images/088/113/607/large/daniel-343-golems-guardias-ma.jpg?1747464371', IMGB + 'images/images/088/113/599/large/daniel-343-golems-guardias-detalle-ma.jpg?1747464350'] },
      { tipo: 'as', t: 'Los Mesoneros', d: 'Modelos modulares de los integrantes de Los Mesoneros, con opciones de ropa, cabello y rigging.', sw: 'Blender', url: AS + 'XJ9X8R',
        c: IMG + 'images/images/088/112/176/large/daniel-343-lm-portada-ma.jpg?1781131276',
        g: [IMGB + 'images/images/088/112/183/large/daniel-343-lm-secundaria-ma.jpg?1781131339', IMGB + 'images/images/088/112/161/large/daniel-343-lm-detalle-ma.jpg?1747457592', IMGB + 'images/images/088/112/193/large/daniel-343-lm-wire-front-ma.jpg?1747457720'] },
      { tipo: 'as', t: 'PH5 y Phillip', d: 'PH5 es un robot ágil y versátil; su piloto, Phillip, es un pequeño conejo gris lleno de personalidad.', sw: 'Blender', url: AS + 'rl5GQ6',
        c: IMG + 'images/images/088/114/020/large/daniel-343-ph5-portada-ma.jpg?1781132094',
        g: [IMGB + 'images/images/088/113/993/large/daniel-343-ph5-detalle-ma.jpg?1781130621', IMGB + 'images/images/088/114/029/large/daniel-343-ph5-secundaria-ma.jpg?1747465784', IMG + 'images/images/088/114/036/large/daniel-343-ph5-wire-front-ma.jpg?1747465808'] }
    ]},
    { titulo: 'Vehículos y objetos', items: [
      { tipo: 'as', t: 'CFB: 1970', d: 'Una Ford Bronco clásica modelada desde cero para un proyecto de animación, con estilo animado y low poly.', sw: 'Blender', url: AS + 'nJbGbE',
        c: IMG + 'images/images/088/110/258/large/daniel-343-cx-portada-ma.jpg?1781131163',
        g: [IMGB + 'images/images/088/110/265/large/daniel-343-cx-secundaria-ma.jpg?1747449310', IMGB + 'images/images/088/110/237/large/daniel-343-cx-detalle-ma.jpg?1747449225', IMG + 'images/images/088/110/270/large/daniel-343-cx-wire-front-ma.jpg?1747449332'] },
      { tipo: 'as', t: 'Xbox Series X|S', d: 'Recreaciones detalladas de las Xbox Series X y S, optimizadas para animación y visualización.', sw: 'Blender', url: AS + 'x3x0gO',
        c: IMGB + 'images/images/088/114/565/large/daniel-343-xbox-portada-ma.jpg?1781130571',
        g: [IMGB + 'images/images/088/114/583/large/daniel-343-xbox-series-x-ma.jpg?1747468156', IMG + 'images/images/088/114/578/large/daniel-343-xbox-series-s-ma.jpg?1747468135', IMG + 'images/images/088/114/586/large/daniel-343-xbox-wire-frontv.jpg?1747468179'] },
      { tipo: 'as', t: 'Yadatex: Halo Infinite', d: 'Modelos de la línea oficial de productos Yadatex de Halo Infinite, para su publicidad.', sw: 'Blender', url: AS + 'gRXNQQ',
        c: IMGB + 'images/images/088/111/961/large/daniel-343-yadatex-portada-ma.jpg?1781130973',
        g: [IMG + 'images/images/088/111/952/large/daniel-343-yadatex-mitica-ma.jpg?1747456732', IMGB + 'images/images/088/111/939/large/daniel-343-yadatex-legendaria-ma.jpg?1747456693', IMG + 'images/images/088/111/934/large/daniel-343-yadatex-estuche-ma.jpg?1747456673'] },
      { tipo: 'as', t: 'Materiales BSDF', d: 'Actividad de Optimización de Modelos Tridimensionales explorando configuraciones de materiales BSDF.', sw: 'Blender', url: AS + 'dyE2Ye',
        c: IMG + 'images/images/098/861/942/large/daniel-343-5.webp?1778252736',
        g: [IMG + 'images/images/098/861/986/large/daniel-343-4.webp?1778252794', IMGB + 'images/images/098/861/947/large/daniel-343-6.webp?1778252741', IMGB + 'images/images/098/861/951/large/daniel-343-7.webp?1778252747'] }
    ]},
    { titulo: 'Escultura y práctica', items: [
      { tipo: 'as', t: 'Snake Dessert', d: 'Exploraciones de postres de serpiente para un proyecto de simulación de fluidos con chocolate derretido.', sw: 'Blender', url: AS + 'zzJxkZ',
        c: IMGB + 'covers/images/100/064/927/large/daniel-343-daniel-343-portadapostres2.webp?1781765373',
        g: [IMGB + 'images/images/100/065/067/large/daniel-343-galleta-rellena.webp?1781765277', IMGB + 'images/images/100/065/073/large/daniel-343-galleta-v2.webp?1781765292', IMG + 'images/images/100/065/060/large/daniel-343-panesito.webp?1781765272'] },
      { tipo: 'as', t: 'Rana', d: 'Ejercicio de modelado para practicar, hecho en tiempo récord.', sw: 'Blender', url: AS + '1L1NX8',
        c: IMGB + 'images/images/100/064/643/large/daniel-343-ranosa.webp?1781763767', g: [] },
      { tipo: 'as', t: 'Ámbar', d: 'Gata en escultura digital.', sw: 'Blender', url: AS + 'AZPOPy',
        c: IMGB + 'images/images/086/301/021/large/daniel-343-ambar-cat-sculpting.jpg?1742852962', g: [] },
      { tipo: 'as', t: 'Calico Cat', d: 'Gato calicó en escultura digital.', sw: 'Blender', url: AS + 'GvJeQ3',
        c: IMGB + 'images/images/086/404/267/large/daniel-343-calico-render.jpg?1781131075',
        g: [IMG + 'images/images/086/404/398/large/daniel-343-sideview-render.jpg?1743102805', IMG + 'images/images/086/404/244/large/daniel-343-detail.jpg?1743102575'] },
      { tipo: 'as', t: 'Mapache', d: 'Mapache en escultura digital.', sw: 'Blender', url: AS + '6LzD35',
        c: IMGB + 'images/images/086/593/565/large/daniel-343-racoon.jpg?1743576093',
        g: [IMG + 'images/images/086/593/566/large/daniel-343-racoon-2.jpg?1743576097', IMGB + 'images/images/086/593/569/large/daniel-343-racoon-3.jpg?1743576101'] }
    ]}
  ]
},
{
  id: 'personajes', nombre: 'Diseño de personaje', color: '#ffbd59',
  intro: 'Diseño de personajes en Krita para la asignatura de Diseño de Personajes, del concepto a la hoja final.',
  grupos: [
    { titulo: 'Personajes', items: [
      { tipo: 'as', t: 'Kóphoss', d: 'Proyecto académico de la asignatura Diseño de Personajes.', sw: 'Krita', url: AS + 'WXyA23',
        c: IMGB + 'covers/images/099/847/871/large/daniel-343-daniel-343-kophoss.webp?1781130066',
        g: [IMG + 'images/images/098/864/056/large/daniel-343-38.webp?1778256765', IMG + 'images/images/098/864/022/large/daniel-343-28.webp?1778256714', IMG + 'images/images/098/864/030/large/daniel-343-29.webp?1778256725'] },
      { tipo: 'as', t: 'Kibé', d: 'Proyecto académico de la asignatura Diseño de Personajes.', sw: 'Krita', url: AS + 'x38aAR',
        c: IMG + 'covers/images/099/847/910/large/daniel-343-daniel-343-kibe.webp?1781130201',
        g: [IMGB + 'images/images/098/863/843/large/daniel-343-41.webp?1778256277', IMGB + 'images/images/098/863/731/large/daniel-343-3.webp?1778256048', IMGB + 'images/images/098/863/733/large/daniel-343-4.webp?1778256051'] },
      { tipo: 'as', t: 'Kerectti', d: 'Personaje de temática de Día de Muertos basado en la flor de cempasúchil.', sw: 'Krita', url: AS + 'XJm5qL',
        c: IMG + 'images/images/098/863/608/large/daniel-343-14.jpg?1781130226',
        g: [IMG + 'images/images/098/863/582/large/daniel-343-3.webp?1778255734', IMG + 'images/images/098/863/584/large/daniel-343-4.webp?1778255736', IMG + 'images/images/098/863/588/large/daniel-343-5.webp?1778255739'] },
      { tipo: 'as', t: 'Kopablo', d: 'Basado en la canción "Pablo" de Danna Paola, reimaginado como un íncubo relacionado con la Luna.', sw: 'Krita', url: AS + '6LAYKN',
        c: IMG + 'images/images/098/863/420/large/daniel-343-kopablo.webp?1778255333', g: [] }
    ]}
  ]
},
{
  id: 'simulacion', nombre: 'Simulación y FX', color: '#ffcc00',
  intro: 'Fluidos, partículas, fuego, telas, cuerpos blandos y cuerpos rígidos en Blender 4.5, de la asignatura de Física y Simulación y para promoción de producto.',
  grupos: [
    { titulo: 'Proyectos', items: [
      { tipo: 'as', t: 'Tortugalleta', d: 'Simulación de fluidos y modelo 3D, proyecto de la asignatura de Física y Simulación.', sw: 'Blender', url: AS + 'WdavrE',
        c: IMGB + 'images/images/100/322/171/large/daniel-343-tortugalleta.webp?1782514553',
        g: [IMGB + 'images/images/100/322/297/original/daniel-343-ezgif-com-video-to-gif-converter.gif?1782515058'] },
      { tipo: 'as', t: 'Física y Simulación Vol. 1', d: 'Recopilación de actividades de Física y Simulación: los principios de la física en un entorno 3D.', sw: 'Blender', url: AS + 'Ez3Brq',
        c: IMGB + 'covers/images/100/065/013/large/daniel-343-daniel-343-screenshot-2026-06-18-at-00-44-50-artstation-academico-fisica-y-simulacion-vol-1-daniel-343.webp?1781765127',
        g: [IMGB + 'images/images/098/862/585/original/daniel-343-ezgif-51fbc4f15a115261.gif?1781131721', IMG + 'images/images/098/862/576/original/daniel-343-ezgif-5eb5a55ce455bb3d.gif?1778253712', IMGB + 'images/images/098/862/587/original/daniel-343-ezgif-5041c8e615561b1b.gif?1778253727'] }
    ]},
    { titulo: 'Fluidos y líquidos', items: [
      { tipo: 'yt', t: 'Simulación de fluidos', d: 'Proyecto de la asignatura de Física y Simulación.', id: 'Fi9oCcywGrY' },
      { tipo: 'yt', t: 'Simulación de líquido', d: 'Modelo: NATOVIC_21, "concrete cat statue".', id: 'dp-_5Q52H0M' },
      { tipo: 'yt', t: 'Promoción de producto I', d: 'Líquido para la marca MILK SNAKE de Valentina Kadiyama.', id: '9Q-vYKq8Ecw' },
      { tipo: 'yt', t: 'Promoción de producto II', d: 'Líquido para la marca MILK SNAKE de Valentina Kadiyama.', id: '0lQRuorzRyY' },
      { tipo: 'yt', t: 'Promoción de producto III', d: 'Líquido para la marca MILK SNAKE de Valentina Kadiyama.', id: 'jBnR2BNLYe8' }
    ]},
    { titulo: 'Partículas y efectos volumétricos', items: [
      { tipo: 'yt', t: 'Particles velocity', d: 'Velocidad de partículas.', id: '1s2UUlBbo0o' },
      { tipo: 'yt', t: 'Simulación de fuego', d: 'Efectos volumétricos y físicas térmicas de fuego.', id: '3R904EYbrdQ' },
      { tipo: 'yt', t: 'Particle physics', d: 'Interacción de sistemas de partículas.', id: 'AVbVQVwG4Q8' }
    ]},
    { titulo: 'Telas y cuerpos blandos', items: [
      { tipo: 'yt', t: 'Cloth + hook', d: 'Tela y ganchos mecánicos.', id: 'ZQClqPHGee0' },
      { tipo: 'yt', t: 'Cloth + wind', d: 'Tela con fuerzas de viento.', id: 'qCU7wb0Q8uc' },
      { tipo: 'yt', t: 'Soft body', d: 'Deformación y rebote de cuerpos blandos.', id: '83-pstMu6_Y' }
    ]},
    { titulo: 'Destrucción y cuerpos rígidos', items: [
      { tipo: 'yt', t: 'Cell fracture', d: 'Fractura de celdas y destrucción.', id: 'xWK_Blf457Q' },
      { tipo: 'yt', t: 'Rigid body I', d: 'Colisiones y gravedad.', id: '7SeMkszQIYE' },
      { tipo: 'yt', t: 'Rigid body II', d: 'Impactos encadenados.', id: 'HPhKENjaybc' },
      { tipo: 'yt', t: 'Rigid body III', d: 'Comportamiento cinemático.', id: 'KrxUsmMPwMA' },
      { tipo: 'yt', t: 'Rigid body IV', d: 'Colisiones complejas.', id: 'IGC_3lTu7Ik' },
      { tipo: 'yt', t: 'Rigid body y constraints', d: 'Restricciones de unión entre objetos.', id: 'ZAG43OulOyY' }
    ]}
  ]
},
{
  id: 'edicion', nombre: 'Edición de video', color: '#ff3131',
  intro: 'Videos para TikTok de Reach 343 y promoción de producto para Yadatex, editados en DaVinci Resolve. La cifra de cada video son sus vistas en TikTok.',
  grupos: [
    { titulo: 'Mejores métricas', items: [
      { tipo: 'tt', t: '¿Cuál es tu videojuego favorito?', img: OLD + 'game-favorito.jpg', url: TT + '7265039706105072902', v: '519.7K' },
      { tipo: 'tt', t: 'Más de 10,000 votaron', img: OLD + 'diezmil-votos.jpg', url: TT + '7266153066880191749', v: '413.4K' },
      { tipo: 'tt', t: '¡Estoy desarrollando un juego de Halo!', img: OLD + 'desarrollando-juego.jpg', url: TT + '7331067339615554821', v: '98.3K' },
      { tipo: 'tt', t: 'What if? Halo Infinite', img: OLD + 'whatif-infinite.jpg', url: TT + '7334050693365484806', v: '97.2K' }
    ]},
    { titulo: 'Mejor editados', items: [
      { tipo: 'tt', t: 'El diseño de niveles de Halo 3', img: OLD + 'niveles-halo3.jpg', url: TT + '7597982436563193109', v: '4.6K' },
      { tipo: 'tt', t: 'Analizando armamento: Halo MA40', d: 'Versión extendida.', img: OLD + 'armamento-ma40.jpg', url: DR('1vE7LOonJuOObFQ-dKaF-z5FPaMoTrjKm'), v: '7.2K' },
      { tipo: 'tt', t: 'Diseñando mecánicas: inventario', img: OLD + 'mecanicas-juego.jpg', url: TT + '7614236896688114964', v: '23.7K' },
      { tipo: 'tt', t: 'Mejorando la tienda de Halo Infinite', img: OLD + 'tienda-infinite.jpg', url: TT + '7242021998560333061', v: '72.6K' }
    ]},
    { titulo: 'Promoción de producto · Yadatex', items: [
      { tipo: 'tt', t: 'Mochila Legendaria Halo', img: OLD + 'mochila-legendaria.jpg', url: TT + '7602751958671265044', v: '100.7K' },
      { tipo: 'tt', t: 'Mochila Combat 117 Halo', img: OLD + 'mochila-combat.jpg', url: TT + '7609057845501365525', v: '27.2K' },
      { tipo: 'tt', t: 'Mochila Batman Classic', d: 'Sin publicar: en espera de restock.', img: OLD + 'mochila-batman.jpg.png', url: DR('1yOvNS_5IASmmTU30k5EOn_Ikfx2V7fCC') },
      { tipo: 'tt', t: 'Mochila Zoro Premium', d: 'Sin publicar: en espera de restock.', img: OLD + 'mochila-zoro.jpg.png', url: DR('1J0rKsrKwqFjSC1HAXM4cyme88xzVg9hS') }
    ]},
    { titulo: 'Análisis, tutoriales y making of', items: [
      { tipo: 'tt', t: 'Calificando diseños: Halo Mark V', img: OLD + 'disenos-markv.jpg', url: TT + '7599085678181256469' },
      { tipo: 'tt', t: '¿Cómo hacer videos para TikTok Shop?', img: OLD + 'tiktok-shop.jpg', url: TT + '7604216964415786261', v: '2.9K' },
      { tipo: 'tt', t: 'Making of: Xbox 360', d: 'Modelado 3D.', img: OLD + 'making-xbox360.jpg', url: TT + '7280254896513830149', v: '48.6K' },
      { tipo: 'tt', t: 'Making of D1N: Halo MA40', img: OLD + 'making-d1n.jpg', url: TT + '7621887438042025236', v: '1.8K' },
      { tipo: 'tt', t: '¡Quiero ser animador!', img: OLD + 'quiero-animador.jpg', url: TT + '7269852838048681221', v: '57.3K' }
    ]}
  ]
}
];
