 const jugadores = [
    
  { nombre: "Aslan", partidos: 202, goles: 251, asistencias: 130, mvp: 20, posicion: "DC/EI/MCO", nacionalidad: "Venezolano 🇻🇪", edad: 19 },
  { nombre: "Dawins", partidos: 194, goles: 210, asistencias: 126, mvp: 16, posicion: "ED/MCO/MC", nacionalidad: "Dominicano 🇩🇴", edad: 19 },
  { nombre: "Wenderly", partidos: 148, goles: 199, asistencias: 59, mvp: 8, posicion: "DC/EI/ED", nacionalidad: "Haitiano 🇭🇹", edad: 20 }
  { nombre: "Sebastián", partidos: 185, goles: 116, asistencias: 58, mvp: 21, posicion: "DFC/DC", nacionalidad: "Venezolano 🇻🇪", edad: 21 },
  { nombre: "Eliant", partidos: 107, goles: 87, asistencias: 69, mvp: 5, posicion: "ED/EI", nacionalidad: "Dominicano 🇩🇴", edad: 18 },
  { nombre: "Josue", partidos: 41, goles: 71, asistencias: 27, mvp: 0, posicion: "DC", nacionalidad: "Venezolano 🇻🇪", edad: 20 },
  { nombre: "Christian", partidos: 86, goles: 12, asistencias: 79, mvp: 1, posicion: "MC/DFC", nacionalidad: "Dominicano 🇩🇴", edad: 20 },
  { nombre: "Daniel", partidos: 46, goles: 23, asistencias: 21, mvp: 9, posicion: "DFC/MCD/MC", nacionalidad: "Dominicano 🇩🇴", edad: 17 },
  { nombre: "Miguel", partidos: 86, goles: 28, asistencias: 11, mvp: 0, posicion: "LD/MC/MCO", nacionalidad: "Dominicano 🇩🇴", edad: 19 },
  { nombre: "Jeremy", partidos: 46, goles: 25, asistencias: 14, mvp: 3, posicion: "EI/ED", nacionalidad: "Dominicano 🇩🇴", edad: 17 },
  { nombre: "Joelfry", partidos: 83, goles: 36, asistencias: 24, mvp: 8, posicion: "MCD/MC", nacionalidad: "Dominicano 🇩🇴", edad: 19 },
  { nombre: "Gari", partidos: 45, goles: 11, asistencias: 24, mvp: 3, posicion: "DFC/MC", nacionalidad: "Dominicano 🇩🇴", edad: 19 },
  { nombre: "Adonys", partidos: 58, goles: 27, asistencias: 11, mvp: 10, posicion: "PO/DFC/DC", nacionalidad: "Dominicano 🇩🇴", edad: 20 },
  { nombre: "Leo", partidos: 115, goles: 9, asistencias: 23, mvp: 5, posicion: "DFC/MCD/PO", nacionalidad: "Dominicano 🇩🇴", edad: 20 },
  { nombre: "Nicolás", partidos: 68, goles: 15, asistencias: 20, mvp: 5, posicion: "DFC/MC/LD", nacionalidad: "Dominicano 🇩🇴", edad: 14 },
  { nombre: "Keurys", partidos: 28, goles: 13, asistencias: 8, mvp: 0, posicion: "EI", nacionalidad: "Dominicano 🇩🇴", edad: 16 },
  { nombre: "Geraldo", partidos: 80, goles: 6, asistencias: 21, mvp: 7, posicion: "DFC", nacionalidad: "Dominicano 🇩🇴", edad: 18 },
  { nombre: "Dylan", partidos: 20, goles: 11, asistencias: 10, mvp: 2, posicion: "MCO/ED", nacionalidad: "Dominicano 🇩🇴", edad: 14 },
  { nombre: "Alberto", partidos: 34, goles: 10, asistencias: 5, mvp: 0, posicion: "DFC/PO", nacionalidad: "Dominicano 🇩🇴", edad: 19 },
  { nombre: "Welfry", partidos: 15, goles: 9, asistencias: 2, mvp: 1, posicion: "MCO", nacionalidad: "Dominicano 🇩🇴", edad: 16 },
  { nombre: "Oscar", partidos: 56, goles: 7, asistencias: 5, mvp: 8, posicion: "DFC/MC/PO", nacionalidad: "Dominicano 🇩🇴", edad: 20 },
  { nombre: "Obed", partidos: 16, goles: 2, asistencias: 7, mvp: 3, posicion: "PO/MC", nacionalidad: "Dominicano 🇩🇴", edad: 18 },
  { nombre: "Argenis", partidos: 4, goles: 2, asistencias: 4, mvp: 0, posicion: "MC", nacionalidad: "Dominicano 🇩🇴", edad: 20 },
  { nombre: "Jacob", partidos: 8, goles: 3, asistencias: 2, mvp: 2, posicion: "DC", nacionalidad: "Dominicano 🇩🇴", edad: 13 },
  { nombre: "Eric", partidos: 5, goles: 2, asistencias: 0, mvp: 0, posicion: "DFC", nacionalidad: "Dominicano 🇩🇴", edad: 18 },
  { nombre: "Lecnar", partidos: 42, goles: 0, asistencias: 0, mvp: 2, posicion: "DFC/PO", nacionalidad: "Dominicano 🇩🇴", edad: 17 },
  { nombre: "Abiel", partidos: 8, goles: 2, asistencias: 2, mvp: 5, posicion: "DFC/MCD", nacionalidad: "Dominicano 🇩🇴", edad: 14 },
  { nombre: "Niño", partidos: 2, goles: 0, asistencias: 0, mvp: 1, posicion: "N/A", nacionalidad: "Dominicano 🇩🇴", edad: "N/A" },
  { nombre: "Josue", partidos: 1, goles: 0, asistencias: 0, mvp: 0, posicion: "N/A", nacionalidad: "Dominicano 🇩🇴", edad: "N/A" },
  { nombre: "Gael", partidos: 1, goles: 0, asistencias: 0, mvp: 0, posicion: "ED/EI", nacionalidad: "Dominicano 🇩🇴", edad: 14 },
  { nombre: "Fernando", partidos: 1, goles: 0, asistencias: 0, mvp: 0, posicion: "MC", nacionalidad: "Dominicano 🇩🇴", edad: 12 },
  { nombre: "Emmanuel", partidos: 2, goles: 0, asistencias: 1, mvp: 1, posicion: "DFC/LI", nacionalidad: "Haitiano 🇭🇹", edad: 14 },
  { nombre: "Erick", partidos: 2, goles: 0, asistencias: 0, mvp: 0, posicion: "LD/LI/EI", nacionalidad: "N/A", edad: 13 }
];
let maxGoles = 0, maxAsistencias = 0, maxGMasA = 0, maxMvp = 0;

jugadores.forEach(j => {
    j.goles = parseInt(j.goles) || 0;
    j.asistencias = parseInt(j.asistencias) || 0;
    j.partidos = parseInt(j.partidos) || 0;
    j.mvp = parseInt(j.mvp) || 0;
    j.gMasA = j.goles + j.asistencias;

    if (j.goles > maxGoles) maxGoles = j.goles;
    if (j.asistencias > maxAsistencias) maxAsistencias = j.asistencias;
    if (j.gMasA > maxGMasA) maxGMasA = j.gMasA;
    if (j.mvp > maxMvp) maxMvp = j.mvp;
});

jugadores.forEach(j => {
    let titulosArray = [];
    if (j.goles === maxGoles && maxGoles > 0) titulosArray.push("⚽");
    if (j.asistencias === maxAsistencias && maxAsistencias > 0) titulosArray.push("🦵");
    if (j.gMasA === maxGMasA && maxGMasA > 0) titulosArray.push("⚔️");
    if (j.mvp === maxMvp && maxMvp > 0) titulosArray.push("⭐");
    j.titulo = titulosArray.join(" ");
});

jugadores.sort((a, b) => a.nombre.localeCompare(b.nombre));

const contenedorLista = document.getElementById("lista-jugadores");

function renderizarLista(filtro = "") {
    contenedorLista.innerHTML = "";
    const filtroMinuscula = filtro.toLowerCase();

    jugadores.forEach(j => {
        if (!j.nombre.toLowerCase().includes(filtroMinuscula)) return;

        const urlParams = `user=${encodeURIComponent(j.nombre)}&pj=${j.partidos}&g=${j.goles}&a=${j.asistencias}&mvp=${j.mvp}&t=${encodeURIComponent(j.titulo || "-")}&pos=${encodeURIComponent(j.posicion)}&nac=${encodeURIComponent(j.nacionalidad)}&edad=${j.edad}`;

        const enlace = document.createElement("a");
        enlace.href = `perfil_historico.html?${urlParams}`;
        enlace.className = "tarjeta-jugador";

        enlace.innerHTML = `
            <div class="info-basica">
                <div class="inicial-avatar">${j.nombre.charAt(0)}</div>
                <div class="datos-texto">
                    <span class="nombre-lista">${j.nombre}</span>
                    <span class="posicion-lista">${j.posicion}</span>
                </div>
            </div>
            <div class="flecha-ver">→</div>
        `;
        contenedorLista.appendChild(enlace);
    });
}

document.getElementById("buscador").addEventListener("input", (e) => {
    renderizarLista(e.target.value);
});

renderizarLista();