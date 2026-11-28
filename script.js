const saludo = document.querySelector("#saludo");
const fechaActual = new Date();
const hora = fechaActual.getHours();
const anioActual = fechaActual.getFullYear();

if (saludo) {
  if (hora < 12) {
    saludo.textContent = "Buenos días · Bienvenido a mi portafolio";
  } else if (hora < 19) {
    saludo.textContent = "Buenas tardes · Bienvenido a mi portafolio";
  } else {
    saludo.textContent = "Buenas noches · Bienvenido a mi portafolio";
  }
}

const anioFormacion = document.querySelector("#anio-formacion");
if (anioFormacion) {
  anioFormacion.textContent = anioActual;
}

const anioFormacion2 = document.querySelector("#anio-formacion-2");
if (anioFormacion2) {
  anioFormacion2.textContent = anioActual;
}

const anioPie = document.querySelector("#anio-pie");
if (anioPie) {
  anioPie.textContent = anioActual;
}

const enlacesNav = document.querySelectorAll(".nav-enlace");
for (const enlace of enlacesNav) {
  enlace.addEventListener("click", function () {
    for (const item of enlacesNav) {
      item.classList.remove("activo");
    }
    enlace.classList.add("activo");
  });
}

const btnLeerMas = document.querySelector("#btn-leer-mas");
const textoExtra = document.querySelector("#texto-extra");
if (btnLeerMas && textoExtra) {
  btnLeerMas.addEventListener("click", function () {
    textoExtra.classList.toggle("oculto");
    btnLeerMas.textContent = textoExtra.classList.contains("oculto")
      ? "Leer más"
      : "Leer menos";
  });
}

const btnArriba = document.querySelector("#btn-arriba");
if (btnArriba) {
  btnArriba.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

const botonTema = document.querySelector("#boton-tema");
if (botonTema) {
  botonTema.addEventListener("click", function () {
    document.body.classList.toggle("oscuro");
    if (document.body.classList.contains("oscuro")) {
      botonTema.textContent = "Modo claro";
      localStorage.setItem("tema", "oscuro");
    } else {
      botonTema.textContent = "Modo oscuro";
      localStorage.setItem("tema", "claro");
    }
  });
}

const habilidades = [
  "HTML5 semántico",
  "CSS3 y diseño responsive",
  "JavaScript (DOM, eventos y localStorage)",
  "Trabajo en equipo",
  "Comunicación efectiva"
];

const listaHabilidades = document.querySelector("#lista-habilidades");
if (listaHabilidades) {
  listaHabilidades.innerHTML = "";
  for (const habilidad of habilidades) {
    listaHabilidades.innerHTML += `<li>${habilidad}</li>`;
  }
}

const servicios = [
  {
    titulo: "Carta Digital de Chifa",
    texto: "Menú interactivo con platos como arroz chaufa, tallarín saltado y wantán."
  },
  {
    titulo: "Pedidos y Reservas",
    texto: "Formularios validados para reservas de mesa y pedidos para llevar."
  },
  {
    titulo: "Diseño Responsive",
    texto: "Adaptado para revisar la carta desde celular, tablet o computadora."
  },
  {
    titulo: "Publicación en GitHub",
    texto: "Sitio web listo y publicado con control de versiones en línea."
  }
];

function crearServicio(servicio) {
  return `
    <article class="mini-tarjeta">
      <h3>${servicio.titulo}</h3>
      <p>${servicio.texto}</p>
    </article>
  `;
}

const contenedorServicios = document.querySelector("#servicios-lista");
if (contenedorServicios) {
  contenedorServicios.innerHTML = "";
  for (const servicio of servicios) {
    contenedorServicios.innerHTML += crearServicio(servicio);
  }
}

const proyectos = [
  {
    titulo: "Chifa Dragón Dorado",
    descripcion: "Carta web con chaufa especial, aeropuerto y combos familiares.",
    imagen: "img/chifa.webp",
    enlace: "#contacto",
    nuevo: true
  },
  {
    titulo: "Wok & Sabor",
    descripcion: "Sección de entradas, sopas wantán y contacto rápido.",
    imagen: "img/wok.jpg",
    enlace: "#contacto",
    nuevo: false
  },
  {
    titulo: "Mi portafolio",
    descripcion: "Este sitio, construido en el curso.",
    imagen: "img/portafolio.jpg",
    enlace: "#sobre-mi",
    nuevo: false
  },
  {
    titulo: "Calculadora de Cuenta y IGV",
    descripcion: "Cálculo rápido para dividir cuentas de chifa entre amigos.",
    imagen: "img/tarjetapresentacion.jpg",
    enlace: "#contacto",
    nuevo: true
  }
];

function crearTarjeta(proyecto) {
  let etiqueta = "";
  if (proyecto.nuevo) {
    etiqueta = `<span class="etiqueta">Nuevo</span>`;
  }
  return `
    <article class="proyecto">
      ${etiqueta}
      <div class="proyecto-marco">
        <img src="${proyecto.imagen}" alt="Captura de ${proyecto.titulo}" onerror="this.style.display='none'">
      </div>
      <h3>${proyecto.titulo}</h3>
      <p>${proyecto.descripcion}</p>
      <a href="${proyecto.enlace}" class="ver-proyecto">Ver proyecto</a>
    </article>
  `;
}

const galeria = document.querySelector("#galeria");
const totalProyectos = document.querySelector("#total-proyectos");
if (galeria) {
  galeria.innerHTML = "";
  for (const proyecto of proyectos) {
    galeria.innerHTML += crearTarjeta(proyecto);
  }
}
if (totalProyectos) {
  totalProyectos.textContent = `Total: ${proyectos.length} proyectos`;
}

const formulario = document.querySelector("#formulario");
const exito = document.querySelector("#mensaje-exito");

function mostrarError(id, texto) {
  const campoError = document.querySelector(`#error-${id}`);
  if (campoError) {
    campoError.textContent = texto;
  }
}

function limpiarErrores() {
  for (const error of document.querySelectorAll(".error")) {
    error.textContent = "";
  }
  if (exito) {
    exito.textContent = "";
  }
}

function validarNombre(nombre) {
  if (nombre.length < 3) {
    mostrarError("nombre", "Escribe al menos 3 letras.");
    return false;
  }
  return true;
}

function validarMensaje(mensaje) {
  if (mensaje.length < 10) {
    mostrarError("mensaje", "Escribe al menos 10 caracteres.");
    return false;
  }
  return true;
}

function validarCorreo(correo) {
  if (!correo.includes("@") || !correo.includes(".")) {
    mostrarError("correo", "Escribe un correo válido.");
    return false;
  }
  return true;
}

const campoMensaje = document.querySelector("#mensaje");
const contador = document.querySelector("#contador");

if (campoMensaje && contador) {
  const borradorGuardado = localStorage.getItem("borrador");
  if (borradorGuardado) {
    campoMensaje.value = borradorGuardado;
    contador.textContent = `${campoMensaje.value.length} / 300`;
  }

  campoMensaje.addEventListener("input", function () {
    contador.textContent = `${campoMensaje.value.length} / 300`;
    localStorage.setItem("borrador", campoMensaje.value);
  });
}

if (formulario) {
  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    limpiarErrores();

    const nombre = document.querySelector("#nombre").value.trim();
    const correo = document.querySelector("#correo").value.trim();
    const mensaje = campoMensaje.value.trim();

    const okNombre = validarNombre(nombre);
    const okCorreo = validarCorreo(correo);
    const okMensaje = validarMensaje(mensaje);

    if (okNombre && okCorreo && okMensaje) {
      const enviadosGuardados = localStorage.getItem("mensajesEnviados");
      const listaEnviados = enviadosGuardados ? JSON.parse(enviadosGuardados) : [];
      listaEnviados.push({ nombre, correo, mensaje });
      localStorage.setItem("mensajesEnviados", JSON.stringify(listaEnviados));

      console.log(listaEnviados);
      exito.textContent = `Gracias, ${nombre}. Tu mensaje fue enviado.`;
      formulario.reset();
      contador.textContent = "0 / 300";
      localStorage.removeItem("borrador");
    }
  });
}

if (localStorage.getItem("tema") === "oscuro") {
  document.body.classList.add("oscuro");
  if (botonTema) {
    botonTema.textContent = "Modo claro";
  }
}