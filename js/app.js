// Atajos para seleccionar uno o varios elementos del DOM
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];

// Controla la apertura y cierre del menú en pantallas móviles
const menuToggle = $("#menuToggle"), mainNav = $("#mainNav");
menuToggle.addEventListener("click",()=>mainNav.classList.toggle("open"));
$$(".nav a").forEach(a=>a.addEventListener("click",()=>mainNav.classList.remove("open")));

// Información de cada dispositivo para el inspector de topología
const deviceData = {
  router:{icon:"⌁",title:"Router inalámbrico",text:"Es el equipo central que distribuye Internet y administra la red doméstica. Integra conexiones Ethernet y Wi-Fi.",connection:"Ethernet + Wi-Fi",ip:"192.168.1.1"},
  pc1:{icon:"▣",title:"Computadora 1",text:"Equipo de escritorio conectado por cable Ethernet para una conexión estable.",connection:"Ethernet RJ45",ip:"192.168.1.10"},
  pc2:{icon:"▣",title:"Computadora 2",text:"Segundo equipo de escritorio conectado por cable al router central.",connection:"Ethernet RJ45",ip:"192.168.1.11"},
  tablet:{icon:"▱",title:"Tablet",text:"Dispositivo inalámbrico. En el documento del grupo reemplaza al Smart TV del planteamiento inicial.",connection:"Wi-Fi · DHCP",ip:"Automática"},
  printer:{icon:"▤",title:"Impresora inalámbrica",text:"Permite que varios equipos de la misma red envíen trabajos de impresión sin depender de una sola computadora.",connection:"Wi-Fi · DHCP",ip:"Automática"},
  phone1:{icon:"▯",title:"Celular",text:"Dispositivo móvil que accede a Internet y a los recursos de la red mediante Wi-Fi.",connection:"Wi-Fi · DHCP",ip:"Automática"},
  phone2:{icon:"▯",title:"Celular",text:"Los celulares se conectan de forma inalámbrica y reciben sus parámetros de red automáticamente.",connection:"Wi-Fi · DHCP",ip:"Automática"}
};

// Actualiza el panel lateral al seleccionar un nodo de la topología
function showDevice(key){
  const d=deviceData[key]; if(!d)return;
  $$(".device-node").forEach(n=>n.classList.toggle("selected",n.dataset.device===key));
  $("#infoIcon").textContent=d.icon;$("#infoTitle").textContent=d.title;$("#infoText").textContent=d.text;
  $("#infoConnection").textContent=d.connection;$("#infoIp").textContent=d.ip;
}

// Escucha clics y teclas (Enter/Espacio) en los nodos del diagrama
$$(".device-node").forEach(n=>{
  n.addEventListener("click",()=>showDevice(n.dataset.device));
  n.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();showDevice(n.dataset.device)}});
});
showDevice("router");

// Textos y ventajas según la banda Wi-Fi elegida (2.4 GHz o 5 GHz)
const wifiContent={
 "24":{tag:"MAYOR COBERTURA",title:"Alcance y penetración",desc:"La banda de 2.4 GHz tiene mayor alcance y atraviesa mejor paredes y obstáculos. Es útil cuando los dispositivos están lejos del router.",features:["✓ Mayor cobertura","✓ Mejor penetración de paredes","✓ Compatible con muchos dispositivos","! Puede sufrir más interferencias"]},
 "5":{tag:"MAYOR VELOCIDAD",title:"Rendimiento y velocidad",desc:"La banda de 5 GHz ofrece velocidades más elevadas y generalmente menos interferencias. Es ideal para equipos cercanos al router y actividades que requieren más ancho de banda.",features:["✓ Velocidades más elevadas","✓ Generalmente menos congestión","✓ Ideal para streaming HD y 4K","! Menor alcance y penetración"]}
};

// Cambia el contenido de la sección Wi-Fi al pulsar cada pestaña
$$(".wifi-tab").forEach(btn=>btn.addEventListener("click",()=>{
  $$(".wifi-tab").forEach(b=>b.classList.toggle("active",b===btn));
  const d=wifiContent[btn.dataset.band];$("#frequency").innerHTML=btn.dataset.band==="24"?'2.4<span>GHz</span>':'5<span>GHz</span>';
  $("#wifiTag").textContent=d.tag;$("#wifiTitle").textContent=d.title;$("#wifiDescription").textContent=d.desc;
  $("#wifiFeatures").innerHTML=d.features.map(x=>`<span>${x}</span>`).join("");
}));

// Descripciones y alcances de los distintos tipos de red
const networkData={
 pan:{symbol:"⌁",title:"PAN — Red de Área Personal",desc:"Conecta dispositivos muy cercanos alrededor de una persona, por ejemplo un celular con audífonos Bluetooth o un reloj inteligente.",range:"Pocos metros"},
 lan:{symbol:"▣",title:"LAN — Red de Área Local",desc:"Conecta equipos dentro de un espacio limitado, como una casa, oficina o aula. Puede utilizar conexiones Ethernet.",range:"Espacio local"},
 wlan:{symbol:"◉",title:"WLAN — Red de Área Local Inalámbrica",desc:"Es una red LAN que funciona sin cables, utilizando tecnología inalámbrica como Wi-Fi.",range:"Área local inalámbrica"},
 man:{symbol:"▥",title:"MAN — Red de Área Metropolitana",desc:"Abarca una ciudad o un campus universitario completo, uniendo varias redes LAN.",range:"Ciudad o campus"},
 wan:{symbol:"◎",title:"WAN — Red de Área Amplia",desc:"Cubre grandes distancias, como países o continentes. Internet es el ejemplo indicado en el documento.",range:"Países o continentes"}
};

// Muestra los detalles del tipo de red seleccionado
$$(".network-type").forEach(btn=>btn.addEventListener("click",()=>{
  $$(".network-type").forEach(b=>b.classList.toggle("active",b===btn));
  const d=networkData[btn.dataset.type];$("#typeSymbol").textContent=d.symbol;$("#typeTitle").textContent=d.title;
  $("#typeDescription").textContent=d.desc;$("#typeRange").textContent=d.range;
}));

// Calcula y muestra el progreso de medidas de seguridad marcadas
const checks=$$(".security-checks input");
function updateSecurity(){
  const count=checks.filter(c=>c.checked).length;
  $("#securityProgress").style.width=(count/checks.length*100)+"%";
  $("#securityCount").textContent=`${count} / 6 medidas aplicadas`;
}
checks.forEach(c=>c.addEventListener("change",updateSecurity));

// Banco de preguntas del cuestionario interactivo
const questions=[
 {q:"¿Qué topología se propone para la red doméstica?",a:["Bus","Anillo","Estrella","Malla"],correct:2,why:"La topología en estrella conecta todos los dispositivos a un equipo central."},
 {q:"¿Cuál es la dirección IP propuesta para el router?",a:["192.168.1.10","192.168.1.1","192.168.0.0","8.8.8.8"],correct:1,why:"El router utiliza 192.168.1.1 como puerta de enlace."},
 {q:"¿Qué protocolo asigna automáticamente direcciones IP?",a:["HTTP","FTP","DHCP","RJ45"],correct:2,why:"DHCP entrega automáticamente IP, máscara, gateway y DNS."},
 {q:"¿Qué banda Wi-Fi suele tener mayor alcance?",a:["2.4 GHz","5 GHz","Ambas siempre igual","Ninguna"],correct:0,why:"2.4 GHz tiene mayor alcance y atraviesa mejor paredes y obstáculos."},
 {q:"¿Qué sucede si dos equipos usan la misma IP en una red?",a:["Aumenta la velocidad","Se crea un conflicto IP","Se duplica el ancho de banda","Se activa el Wi-Fi"],correct:1,why:"Cada dispositivo necesita una dirección IP única para comunicarse correctamente."}
];

// Estado actual del quiz y función para dibujar cada pregunta
let qIndex=0,score=0,answered=false;
function renderQuestion(){
  const q=questions[qIndex];answered=false;$("#quizQuestion").textContent=q.q;
  $("#quizProgress").textContent=`PREGUNTA ${qIndex+1} / ${questions.length}`;
  $("#quizBar").style.width=(qIndex/questions.length*100)+"%";
  $("#quizFeedback").textContent="Selecciona una respuesta para continuar.";
  $("#nextQuestion").disabled=true;$("#nextQuestion").textContent=qIndex===questions.length-1?"VER RESULTADO":"SIGUIENTE →";
  $("#quizOptions").innerHTML=q.a.map((a,i)=>`<button class="quiz-option" data-answer="${i}">${String.fromCharCode(65+i)}. ${a}</button>`).join("");
  $$(".quiz-option").forEach(btn=>btn.addEventListener("click",()=>{
    if(answered)return;answered=true;const chosen=Number(btn.dataset.answer),correct=chosen===q.correct;
    if(correct)score++;
    $$(".quiz-option").forEach((b,i)=>{b.disabled=true;if(i===q.correct)b.classList.add("correct");else if(i===chosen)b.classList.add("wrong")});
    $("#quizFeedback").textContent=(correct?"¡Correcto! ":"No exactamente. ")+q.why;
    $("#nextQuestion").disabled=false;
  }));
}

// Avanza a la siguiente pregunta o muestra el puntaje final y reinicio
$("#nextQuestion").addEventListener("click",()=>{
  if(!answered)return;
  if(qIndex<questions.length-1){qIndex++;renderQuestion();}
  else{
    $("#quizQuestion").textContent=`Resultado: ${score} de ${questions.length}`;
    $("#quizOptions").innerHTML=`<div class="quiz-result">${score>=4?"¡Excelente trabajo!":"¡Buen intento! Revisa las secciones y vuelve a intentarlo."}</div>`;
    $("#quizFeedback").textContent="Has completado la evaluación.";
    $("#quizBar").style.width="100%";$("#quizProgress").textContent="EVALUACIÓN COMPLETADA";
    $("#nextQuestion").textContent="REPETIR ↻";
    $("#nextQuestion").disabled=false;
    $("#nextQuestion").onclick=()=>{qIndex=0;score=0;$("#nextQuestion").onclick=null;renderQuestion()};
  }
});
renderQuestion();

// Imágenes y etiquetas asociadas a cada categoría del CRUD
const categoryAssets = {
  "Computadora": { img: "img/pc.png", label: "COMPUTADORA" },
  "Celular": { img: "img/celular.png", label: "CELULAR" },
  "Smart TV / Tablet": { img: "img/tv.png", label: "SMART TV / TABLET" },
  "Impresora": { img: "img/impresora.png", label: "IMPRESORA" },
  "Router / AP": { img: "img/router.png", label: "ROUTER / AP" }
};

// Lista inicial de dispositivos de la red doméstica en memoria
let devicesList = [
  { id: 1, name: "Router Principal", category: "Router / AP", ip: "192.168.1.1", connection: "Ethernet + Wi-Fi", status: "Activo" },
  { id: 2, name: "Computadora 1", category: "Computadora", ip: "192.168.1.10", connection: "Ethernet", status: "Activo" },
  { id: 3, name: "Computadora 2", category: "Computadora", ip: "192.168.1.11", connection: "Ethernet", status: "Activo" },
  { id: 4, name: "Celular 1", category: "Celular", ip: "DHCP (Automática)", connection: "Wi-Fi", status: "Activo" },
  { id: 5, name: "Tablet / Smart TV", category: "Smart TV / Tablet", ip: "DHCP (Automática)", connection: "Wi-Fi", status: "Activo" },
  { id: 6, name: "Impresora Hogar", category: "Impresora", ip: "DHCP (Automática)", connection: "Wi-Fi", status: "Activo" }
];

// Variables de control para IDs y selección actual
let nextId = 7;
let selectedId = null;

// Referencias a los campos, botones y elementos visuales del CRUD
const devIdEl = $("#devId");
const devCategoryEl = $("#devCategory");
const devNameEl = $("#devName");
const devIpEl = $("#devIp");
const devConnectionEl = $("#devConnection");
const devStatusEl = $("#devStatus");
const btnUpdateEl = $("#btnUpdate");
const btnDeleteEl = $("#btnDelete");
const crudAlertEl = $("#crudAlert");
const selectedBadgeEl = $("#selectedBadge");
const crudTableBodyEl = $("#crudTableBody");

// Actualiza la imagen y etiqueta de vista previa según la categoría
function updatePreview(category) {
  const asset = categoryAssets[category] || categoryAssets["Computadora"];
  $("#previewImg").src = asset.img;
  $("#previewImg").alt = `Vista previa de ${asset.label}`;
  $("#previewLabel").textContent = asset.label;
  $("#previewCategoryText").textContent = `Categoría seleccionada: ${category}`;
}

// Muestra un mensaje de estado o aviso en el módulo CRUD
function setAlert(message) {
  crudAlertEl.textContent = message;
}

// Habilita o deshabilita botones de edición/eliminación según si hay selección
function syncFormButtons() {
  const hasSelection = selectedId !== null;
  devIdEl.value = hasSelection ? selectedId : nextId;
  btnUpdateEl.disabled = !hasSelection;
  btnDeleteEl.disabled = !hasSelection;
  selectedBadgeEl.textContent = hasSelection
    ? `Registro ID #${selectedId} seleccionado`
    : "Ningún registro seleccionado";
}

// Limpia el formulario y restablece el estado sin selección
function clearForm(keepAlert = false) {
  selectedId = null;
  $("#deviceForm").reset();
  devCategoryEl.value = "Computadora";
  devConnectionEl.value = "Ethernet";
  devStatusEl.value = "Activo";
  updatePreview(devCategoryEl.value);
  syncFormButtons();
  renderCrudTable();
  if (!keepAlert) setAlert("Formulario limpio. Listo para agregar un nuevo dispositivo.");
}

// Carga los datos de un dispositivo en el formulario para editarlo o eliminarlo
function selectDevice(id) {
  const item = devicesList.find(d => d.id === id);
  if (!item) return;
  selectedId = item.id;
  devIdEl.value = item.id;
  devCategoryEl.value = item.category;
  devNameEl.value = item.name;
  devIpEl.value = item.ip;
  devConnectionEl.value = item.connection;
  devStatusEl.value = item.status;
  updatePreview(item.category);
  syncFormButtons();
  renderCrudTable();
  setAlert(`Dispositivo "${item.name}" (ID #${item.id}) seleccionado.`);
}

// Dibuja las filas de la tabla y asigna eventos de selección
function renderCrudTable() {
  $("#crudTotal").textContent = `TOTAL REGISTRADOS: ${devicesList.length}`;
  crudTableBodyEl.innerHTML = devicesList.map(d => {
    const asset = categoryAssets[d.category] || categoryAssets["Computadora"];
    const activeClass = d.id === selectedId ? ' style="outline: 2px solid currentColor;"' : "";
    return `
      <tr data-id="${d.id}"${activeClass} style="cursor: pointer;">
        <td>${d.id}</td>
        <td><img src="${asset.img}" alt="${d.category}" style="width: 42px; height: 42px; object-fit: contain; border-radius: 6px; display: block;"></td>
        <td><span class="table-device">${d.name}</span></td>
        <td>${d.category}</td>
        <td class="ip-value">${d.ip}</td>
        <td>${d.connection}</td>
        <td><span class="status-pill ${d.status === "Activo" ? "dhcp" : "static"}">${d.status.toUpperCase()}</span></td>
        <td><button type="button" class="btn btn-ghost btn-select-row" data-id="${d.id}">Seleccionar</button></td>
      </tr>
    `;
  }).join("");

  $$("#crudTableBody tr").forEach(row => {
    row.addEventListener("click", () => selectDevice(Number(row.dataset.id)));
  });
  $$(".btn-select-row").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      selectDevice(Number(btn.dataset.id));
    });
  });
}

// Cambia la vista previa al modificar el selector de categoría
devCategoryEl.addEventListener("change", () => updatePreview(devCategoryEl.value));

// Agrega un nuevo dispositivo al enviar el formulario
$("#deviceForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = devNameEl.value.trim();
  const ip = devIpEl.value.trim();
  if (!name || !ip) return;

  const newItem = {
    id: nextId++,
    name,
    category: devCategoryEl.value,
    ip,
    connection: devConnectionEl.value,
    status: devStatusEl.value
  };
  devicesList.push(newItem);
  setAlert(`Dispositivo "${newItem.name}" agregado a la red doméstica.`);
  clearForm(true);
});

// Modifica los datos del dispositivo seleccionado
btnUpdateEl.addEventListener("click", () => {
  if (selectedId === null) return;
  const name = devNameEl.value.trim();
  const ip = devIpEl.value.trim();
  if (!name || !ip) return;

  devicesList = devicesList.map(d => d.id === selectedId ? {
    ...d,
    name,
    category: devCategoryEl.value,
    ip,
    connection: devConnectionEl.value,
    status: devStatusEl.value
  } : d);

  setAlert(`Dispositivo ID #${selectedId} actualizado correctamente.`);
  clearForm(true);
});

// Elimina el dispositivo seleccionado de la lista
btnDeleteEl.addEventListener("click", () => {
  if (selectedId === null) return;
  const target = devicesList.find(d => d.id === selectedId);
  const removedName = target ? target.name : `ID #${selectedId}`;
  devicesList = devicesList.filter(d => d.id !== selectedId);
  setAlert(`Dispositivo "${removedName}" eliminado de la red doméstica.`);
  clearForm(true);
});

// Limpia el formulario al hacer clic en el botón Limpiar
$("#btnClear").addEventListener("click", () => clearForm(false));

// Inicializa la vista previa, botones y tabla al cargar la página
updatePreview(devCategoryEl.value);
syncFormButtons();
renderCrudTable();