/*=========================================================
  SUPPLY CHAIN CONTROL TOWER
=========================================================*/

const operationData = {
    proveedor: {
        titulo: "Proveedor",
        icono: "fa-industry",
        estado: "Completado",
        descripcion: "Fabricación y preparación de la mercancía.",
        documentos: [
            "Commercial Invoice",
            "Packing List",
            "Orden de Compra"
        ]
    },

    puertoOrigen: {
        titulo: "Puerto Shanghai",
        icono: "fa-anchor",
        estado: "Completado",
        descripcion: "Recepción de la carga y embarque en la naviera.",
        documentos: [
            "Booking",
            "Bill of Lading",
            "VGM"
        ]
    },

    buque: {
        titulo: "Buque MSC",
        icono: "fa-ship",
        estado: "En tránsito",
        descripcion: "Transporte marítimo internacional.",
        documentos: [
            "BL Original",
            "Tracking",
            "Manifiesto"
        ]
    },

    buenaventura: {
        titulo: "Puerto Buenaventura",
        icono: "fa-water",
        estado: "Pendiente",
        descripcion: "Descargue y nacionalización.",
        documentos: [
            "Declaración Importación",
            "BL",
            "Factura Comercial"
        ]
    }
};

const panel = document.querySelector(".operation-content");

document.querySelectorAll(".location-card").forEach(card=>{

    card.addEventListener("click",()=>{

        document
        .querySelectorAll(".location-card")
        .forEach(c=>c.classList.remove("current"));

        card.classList.add("current");

        const etapa = card.dataset.step;

        actualizarPanel(etapa);

    });

});

function actualizarPanel(etapa){

    const data = operationData[etapa];

    if(!data) return;

    panel.innerHTML = `

        <div class="operation-header">

            <i class="fa-solid ${data.icono}"></i>

            <h2>${data.titulo}</h2>

        </div>

        <div class="operation-status">

            <strong>${data.estado}</strong>

        </div>

        <p class="operation-description">

            ${data.descripcion}

        </p>

        <h3>Documentos</h3>

        <ul class="operation-docs">

            ${data.documentos.map(doc=>`<li>${doc}</li>`).join("")}

        </ul>

    `;

}

/*======================================
  Fecha Actual
======================================*/

const fecha = new Date();

const fechaTexto =
fecha.toLocaleDateString("es-CO",{
    day:"2-digit",
    month:"short",
    year:"numeric"
});

const statusCards =
document.querySelectorAll(".status-card");

if(statusCards.length>1){

    statusCards[1]
    .querySelector("strong")
    .textContent=fechaTexto;

}

/*======================================
  Animación KPIs
======================================*/

document.querySelectorAll(".kpi").forEach((card,index)=>{

    card.style.opacity="0";
    card.style.transform="translateY(20px)";

    setTimeout(()=>{

        card.style.transition=".5s";

        card.style.opacity="1";

        card.style.transform="translateY(0px)";

    },index*120);

});

/*======================================
  Alertas
======================================*/

const alerts=[
    "ETA Confirmado",
    "Contenedor sin novedades",
    "Documentación validada",
    "Operación estable"
];

let indice=0;

setInterval(()=>{

    const alertBox=document.querySelector(".alert.info");

    if(alertBox){

        indice++;

        if(indice>=alerts.length){

            indice=0;

        }

        alertBox.innerHTML=`

            <i class="fa-solid fa-circle-info"></i>

            ${alerts[indice]}

        `;

    }

},5000);