const questions = [
  {
    category: "Unidad central",
    question: "¿Qué componente ejecuta las instrucciones y coordina las operaciones del ordenador?",
    answers: ["RAM", "CPU", "Fuente de alimentación", "Tarjeta gráfica"],
    correct: 1
  },
  {
    category: "CPU",
    question: "¿Qué representa el número de GHz de un procesador?",
    answers: ["Su capacidad de almacenamiento", "Su frecuencia de reloj", "Su tamaño físico", "Su consumo eléctrico"],
    correct: 1
  },
  {
    category: "Arquitectura",
    question: "¿Qué significan las siglas CPU?",
    answers: ["Central Processing Unit", "Computer Power Utility", "Control Peripheral Unit", "Central Port Universal"],
    correct: 0
  },
  {
    category: "Memoria",
    question: "¿Qué tipo de memoria permite almacenar datos temporalmente mientras el equipo trabaja?",
    answers: ["ROM", "RAM", "SSD", "BIOS"],
    correct: 1
  },
  {
    category: "Memoria",
    question: "¿Qué significa que la RAM tenga 2 datos por ciclo?",
    answers: ["Que usa tecnología dual channel", "Que tiene dos núcleos", "Que tiene dos cachés", "Que duplica su almacenamiento"],
    correct: 0,
    formula: "2 datos por ciclo indica funcionamiento en doble canal, no significa frecuencia, DDR o PC."
  },
  {
    category: "Memoria",
    question: "¿Cómo se pasa de DDR4-3200 a PC4-25600?",
    answers: ["Se multiplica la frecuencia por 8", "Se divide la frecuencia entre 8", "Se resta 400", "Se multiplica la frecuencia por 10"],
    correct: 0,
    formula: "PC4-25600 = DDR4-3200 × 8 → 3200 × 8 = 25600 MB/s."
  },
  {
    category: "Memoria",
    question: "Si una memoria tiene la etiqueta PC4-25600, ¿qué frecuencia DDR representa?",
    answers: ["3200 MT/s", "25600 MHz", "6400 MHz", "400 MHz"],
    correct: 0,
    formula: "DDR = PC ÷ 8 → 25600 ÷ 8 = 3200 MT/s."
  },
  {
    category: "Memoria",
    question: "¿Qué diferencia principal tiene la ROM respecto a la RAM?",
    answers: ["La ROM guarda datos permanentemente", "La ROM funciona más rápido", "La ROM tiene mayor capacidad siempre", "La ROM solo sirve para el procesador"],
    correct: 0
  },
  {
    category: "Memoria",
    question: "¿Para qué se usa una memoria caché?",
    answers: ["Aumentar la velocidad de acceso a datos frecuentes", "Alimentar la placa base", "Controlar los puertos USB", "Almacenar permanentemente archivos"],
    correct: 0
  },
  {
    category: "Memoria",
    question: "¿Qué tipo de memoria es de acceso aleatorio?",
    answers: ["ROM", "RAM", "EPROM", "EEPROM"],
    correct: 1
  },
  {
    category: "Tipos de RAM",
    question: "¿Qué tecnología de memoria utiliza un bus de 64 bits?",
    answers: ["DDR", "Solo x86", "Solo MBR", "Solo SSD"],
    correct: 0
  },
  {
    category: "Unidades",
    question: "¿Cuántos bytes tiene 1 kilobyte (KB) en unidades binarias?",
    answers: ["100", "1.024", "1.000", "8.192"],
    correct: 1
  },
  {
    category: "Unidades",
    question: "¿Cuánto equivale 1 megabyte (MB) en kilobytes?",
    answers: ["100 KB", "1.024 KB", "512 KB", "10.000 KB"],
    correct: 1
  },
  {
    category: "Unidades",
    question: "¿Cuántos bits hay en 1 byte?",
    answers: ["4", "8", "16", "32"],
    correct: 1
  },
  {
    category: "Unidades",
    question: "¿Qué unidad expresa habitualmente la velocidad de transferencia?",
    answers: ["Hz", "Mbps", "GB", "bit"],
    correct: 1
  },
  {
    category: "Almacenamiento",
    question: "¿Qué componente proporciona alimentación eléctrica a los componentes internos?",
    answers: ["CPU", "Fuente de alimentación", "Disco duro", "RAM"],
    correct: 1
  },
  {
    category: "Sistema de archivos",
    question: "¿Qué sistema de archivos suele utilizar Windows por su amplia compatibilidad?",
    answers: ["NTFS", "EXT4", "APFS", "HFS"],
    correct: 0
  },
  {
    category: "Sistema de archivos",
    question: "¿Cuál de estos sistemas de archivos pertenece al ecosistema Apple?",
    answers: ["FAT32", "NTFS", "APFS", "exFAT"],
    correct: 2
  },
  {
    category: "Sistema de archivos",
    question: "¿Qué función tiene un sistema de archivos?",
    answers: ["Organizar y localizar datos en una partición", "Enfriar el procesador", "Convertir corriente eléctrica", "Ampliar la memoria caché"],
    correct: 0
  },
  {
    category: "Particionado",
    question: "¿Qué permite hacer el particionado?",
    answers: ["Dividir un disco en diferentes particiones o volúmenes", "Cambiar la velocidad del CPU", "Instalar memoria RAM", "Crear una copia de la BIOS"],
    correct: 0
  },
  {
    category: "Particionado",
    question: "¿Qué tabla de particiones es compatible con MBR?",
    answers: ["GPT", "FAT32", "NTFS", "LVM"],
    correct: 0
  },
  {
    category: "Particionado",
    question: "¿Qué significa LVM en Linux?",
    answers: ["Logical Volume Manager", "Local Video Mode", "Linux Memory Variable", "Low Voltage Machine"],
    correct: 0
  }
];

const frequencyQuestions = [
  {
    category: "Leer la etiqueta",
    question: "En DDR2-1066, ¿qué indica el “2”?",
    answers: ["Que es memoria DDR de segunda generación", "Que trabaja a 2 MHz", "Que tiene dos módulos", "Que usa un bus de 2 bits"],
    correct: 0,
    formula: "DDR2 identifica la generación de la memoria. El número 1066 indica la velocidad efectiva de transferencia (1066 MT/s)."
  },
  {
    category: "Leer la etiqueta",
    question: "¿Qué velocidad efectiva de transferencia indica DDR2-1066?",
    answers: ["1066 MT/s", "533 MT/s", "1066 MB/s", "8500 MHz"],
    correct: 0,
    formula: "En el nombre DDR2-1066, 1066 suele indicar 1066 millones de transferencias por segundo (MT/s)."
  },
  {
    category: "Reloj y transferencias",
    question: "Si DDR2-1066 transfiere dos veces por ciclo, ¿cuál es aproximadamente su reloj real?",
    answers: ["533 MHz", "1066 MHz", "2132 MHz", "266 MHz"],
    correct: 0,
    formula: "DDR transfiere dos datos por ciclo: 1066 ÷ 2 = 533 MHz. En los apuntes a veces llaman “frecuencia” al valor efectivo 1066."
  },
  {
    category: "Ancho de banda",
    question: "Con un bus de 64 bits, ¿qué ancho de banda teórico da DDR2-1066?",
    answers: ["8.528 MB/s", "1.066 MB/s", "17.000 MB/s", "533 MB/s"],
    correct: 0,
    formula: "64 bits ÷ 8 = 8 bytes por transferencia; 1066 × 8 = 8528 MB/s, aproximadamente PC2-8500."
  },
  {
    category: "Nombres alternativos",
    question: "¿Qué nombre alternativo corresponde aproximadamente a DDR2-1066?",
    answers: ["PC2-8500", "PC2-1066", "PC3-8500", "PC-17000"],
    correct: 0,
    formula: "1066 MT/s × 8 bytes = 8528 MB/s. El nombre comercial se redondea a PC2-8500."
  },
  {
    category: "PC a DDR",
    question: "Desde PC2-8500, ¿qué velocidad DDR aproximada se obtiene al dividir el ancho de banda entre 8?",
    answers: ["DDR2-1066 (8500 ÷ 8 ≈ 1062,5; valor comercial redondeado)", "DDR2-8500", "DDR3-1066", "DDR2-533"],
    correct: 0,
    formula: "8500 ÷ 8 ≈ 1062,5 MT/s. La etiqueta comercial estándar más cercana es DDR2-1066."
  },
  {
    category: "Canales de memoria",
    question: "El ejemplo PC2-8500 dice que funciona en doble canal. ¿Qué ancho de bus total representa?",
    answers: ["128 bits", "64 bits", "32 bits", "256 bits"],
    correct: 0,
    formula: "Un canal suele tener 64 bits. Dos canales: 64 × 2 = 128 bits."
  },
  {
    category: "Canales de memoria",
    question: "Si PC2-8500 funciona en doble canal, ¿qué ancho de banda aproximado indica el ejemplo?",
    answers: ["17.000 MB/s", "8.500 MB/s", "4.250 MB/s", "1.066 MB/s"],
    correct: 0,
    formula: "Doble canal duplica el ancho de banda teórico: 8500 × 2 ≈ 17.000 MB/s. También: 1066 × 16 bytes ≈ 17.056 MB/s."
  },
  {
    category: "Leer la etiqueta",
    question: "En DDR-400, ¿qué generación de memoria se indica?",
    answers: ["DDR de primera generación", "DDR2", "DDR3", "DDR4"],
    correct: 0,
    formula: "Si el nombre es DDR-400 sin un número después de DDR, se refiere a la generación DDR original."
  },
  {
    category: "Reloj y transferencias",
    question: "DDR-400 transfiere dos datos por ciclo. ¿Cuál es su reloj real aproximado?",
    answers: ["200 MHz", "400 MHz", "800 MHz", "100 MHz"],
    correct: 0,
    formula: "400 MT/s ÷ 2 transferencias por ciclo = 200 MHz de reloj."
  },
  {
    category: "Ancho de banda",
    question: "Con un bus de 64 bits, ¿qué ancho de banda teórico corresponde a DDR-400?",
    answers: ["3.200 MB/s", "400 MB/s", "6.400 MB/s", "200 MB/s"],
    correct: 0,
    formula: "64 bits ÷ 8 = 8 bytes; 400 × 8 = 3200 MB/s."
  },
  {
    category: "Nombres alternativos",
    question: "¿Qué nombre alternativo corresponde a DDR-400 con bus de 64 bits?",
    answers: ["PC-3200", "PC-400", "PC2-3200", "PC-6400"],
    correct: 0,
    formula: "400 MT/s × 8 bytes = 3200 MB/s; por eso se denomina PC-3200."
  },
  {
    category: "Leer una etiqueta PC",
    question: "¿Qué información expresa principalmente el número de PC2-8500?",
    answers: ["Ancho de banda nominal de unos 8500 MB/s por canal", "Frecuencia real de 8500 MHz", "Capacidad de 8500 MB", "Que tiene 8500 pines"],
    correct: 0,
    formula: "PC2 indica DDR2; 8500 es el ancho de banda nominal aproximado en MB/s para un canal de 64 bits."
  },
  {
    category: "Lo que no dice la etiqueta",
    question: "¿Se puede saber solo por el nombre DDR2-1066 si la memoria está instalada en doble canal?",
    answers: ["No; depende de la configuración de los módulos y la placa", "Sí; DDR2 siempre funciona en doble canal", "Sí; 1066 significa dos canales", "No; DDR2 solo funciona en un canal"],
    correct: 0,
    formula: "La etiqueta informa del tipo y la velocidad. El modo de canal depende de cómo se instalen los módulos y de la placa base."
  },
  {
    category: "Lo que no dice la etiqueta",
    question: "¿Se puede deducir la capacidad del módulo (por ejemplo, 8 GB) del nombre DDR2-1066?",
    answers: ["No; la capacidad se indica por separado", "Sí; 1066 significa 1.066 GB", "Sí; todas las DDR2 tienen 8 GB", "No; la memoria RAM no tiene capacidad"],
    correct: 0,
    formula: "DDR2-1066 identifica generación y velocidad, pero no indica la capacidad del módulo ni cómo está configurada la memoria."
  }
];

const unitQuestions = [
  {
    category: "Frecuencia",
    question: "¿A cuántos GHz equivalen 1.000 Hz?",
    answers: ["0,000001 GHz", "0,001 GHz", "0,01 GHz", "1 GHz"],
    correct: 0,
    formula: "1 GHz = 1.000.000.000 Hz; por tanto 1.000 ÷ 1.000.000.000 = 0,000001 GHz."
  },
  {
    category: "Bits",
    question: "En unidades decimales, ¿cuántos kilobits son 1.000 bits?",
    answers: ["1 kb", "1 kB", "8 kb", "0,125 kb"],
    correct: 0,
    formula: "1 kb = 1.000 bit. La b minúscula significa bit; la B mayúscula significa byte."
  },
  {
    category: "Bits y bytes",
    question: "¿Cuántos bytes son 8.192 bits?",
    answers: ["1.024 B", "8.192 B", "1.000 B", "512 B"],
    correct: 0,
    formula: "8.192 ÷ 8 = 1.024 B."
  },
  {
    category: "Almacenamiento",
    question: "Usando unidades decimales, ¿cuántos bytes son 512 kB?",
    answers: ["512.000 B", "524.288 B", "512 B", "4.096 B"],
    correct: 0,
    formula: "1 kB = 1.000 B; entonces 512 × 1.000 = 512.000 B."
  },
  {
    category: "Transferencia",
    question: "¿A cuántos Gbps equivalen 512 Mbps?",
    answers: ["0,512 Gbps", "5,12 Gbps", "0,0512 Gbps", "512.000 Gbps"],
    correct: 0,
    formula: "1 Gbps = 1.000 Mbps; entonces 512 ÷ 1.000 = 0,512 Gbps."
  },
  {
    category: "Transferencia",
    question: "¿A cuántos MB/s equivalen 1.024 kbps? Usa unidades decimales.",
    answers: ["0,128 MB/s", "1,024 MB/s", "8,192 MB/s", "128 MB/s"],
    correct: 0,
    formula: "1.024 kbps = 1.024.000 bit/s; divide entre 8 para obtener B/s: 128.000 B/s = 0,128 MB/s."
  },
  {
    category: "Potencia",
    question: "¿Cuántos kW son 0,5 W?",
    answers: ["0,0005 kW", "0,005 kW", "0,05 kW", "500 kW"],
    correct: 0,
    formula: "1 kW = 1.000 W; entonces 0,5 ÷ 1.000 = 0,0005 kW."
  },
  {
    category: "Transferencia",
    question: "En unidades decimales, ¿cuántos B/s son 1.024 kB/s?",
    answers: ["1.024.000 B/s", "1.048.576 B/s", "8.192 B/s", "1.024 B/s"],
    correct: 0,
    formula: "1 kB = 1.000 B; entonces 1.024 × 1.000 = 1.024.000 B/s."
  },
  {
    category: "Bits y bytes",
    question: "¿A cuántos kbps equivalen 1.024 B/s? Usa unidades decimales.",
    answers: ["8,192 kbps", "1,024 kbps", "128 kbps", "0,128 kbps"],
    correct: 0,
    formula: "1.024 B/s × 8 = 8.192 bit/s = 8,192 kbps."
  },
  {
    category: "Trampa de los apuntes",
    question: "Según la convención indicada por tu profesor, ¿qué unidad debes considerar una trampa/no válida?",
    answers: ["MiB", "MB", "GB", "B"],
    correct: 0,
    formula: "Para este temario, sigue el criterio del profesor: considera MiB una trampa y utiliza las unidades de los apuntes."
  }
];

const definitionQuestions = [
  {
    category: "Memoria",
    question: "¿Qué tipo de memoria pierde su contenido al apagar el ordenador y sirve como memoria de trabajo?",
    answers: ["RAM", "ROM", "EPROM", "EEPROM"],
    correct: 0
  },
  {
    category: "Memoria",
    question: "¿Qué característica describe a la memoria ROM?",
    answers: ["Conserva información aunque se apague el equipo", "Es siempre más rápida que la caché", "Solo almacena archivos de usuario", "Es una memoria exclusivamente gráfica"],
    correct: 0
  },
  {
    category: "Memoria",
    question: "¿Qué significa DRAM?",
    answers: ["Memoria dinámica de acceso aleatorio", "Memoria de solo lectura digital", "Memoria doble de acceso rápido", "Disco de acceso remoto"],
    correct: 0
  },
  {
    category: "Memoria",
    question: "¿Qué indica DDR en el nombre de una memoria?",
    answers: ["Que transfiere dos datos por ciclo de reloj", "Que tiene dos discos", "Que es una memoria de solo lectura", "Que duplica su capacidad al apagar"],
    correct: 0
  },
  {
    category: "Memoria",
    question: "¿Qué es una PROM?",
    answers: ["Memoria de solo lectura programable", "Memoria dinámica de acceso aleatorio", "Memoria temporal de vídeo", "Una memoria RAM de doble canal"],
    correct: 0
  },
  {
    category: "Memoria",
    question: "¿Qué distingue a una EPROM?",
    answers: ["Puede borrarse mediante luz ultravioleta y volver a programarse", "Se borra al apagar el equipo", "Es un tipo de disco duro", "Solo se puede borrar eléctricamente"],
    correct: 0
  },
  {
    category: "Memoria",
    question: "¿Qué permite hacer una EEPROM?",
    answers: ["Borrarla y programarla eléctricamente", "Leerla solo con luz ultravioleta", "Usarla como memoria volátil", "Aumentar la frecuencia del procesador"],
    correct: 0
  },
  {
    category: "Memoria",
    question: "¿Qué tipo de módulo de memoria suele ser más pequeño y habitual en portátiles?",
    answers: ["SO-DIMM", "DIMM de servidor", "DB-25", "PCIe"],
    correct: 0
  },
  {
    category: "Sistema de archivos",
    question: "¿Para qué sirve un sistema de archivos?",
    answers: ["Organizar cómo se guardan y localizan los datos en una partición", "Aumentar físicamente la memoria RAM", "Arrancar el ventilador del procesador", "Convertir una partición en una CPU"],
    correct: 0
  },
  {
    category: "Sistema de archivos",
    question: "¿Cuál de estos sistemas de archivos se asocia habitualmente con Windows?",
    answers: ["NTFS", "EXT4", "APFS", "HFS+"],
    correct: 0
  },
  {
    category: "Sistema de archivos",
    question: "¿Cuál de estos sistemas de archivos se usa habitualmente en Linux?",
    answers: ["EXT4", "APFS", "NTFS", "HFS+"],
    correct: 0
  },
  {
    category: "Sistema de archivos",
    question: "¿Qué sistema de archivos de los apuntes se asocia con Apple?",
    answers: ["APFS", "EXT4", "FAT12", "NTFS"],
    correct: 0
  },
  {
    category: "Sistema de archivos",
    question: "¿Qué sistema de archivos es común en memorias USB por su compatibilidad entre dispositivos?",
    answers: ["exFAT", "EXT4", "APFS", "LVM"],
    correct: 0
  },
  {
    category: "Arranque",
    question: "¿Cuál es la función de un gestor de arranque?",
    answers: ["Permitir elegir o iniciar un sistema operativo", "Formatear automáticamente la memoria RAM", "Controlar la velocidad de los ventiladores", "Organizar archivos dentro de una carpeta"],
    correct: 0
  },
  {
    category: "Arranque",
    question: "¿Cuál de estos nombres corresponde a un gestor de arranque citado en los apuntes?",
    answers: ["GRUB", "NTFS", "DDR4", "HDMI"],
    correct: 0
  },
  {
    category: "Arranque",
    question: "¿Cuál es otro gestor de arranque mencionado en los apuntes?",
    answers: ["LILO", "APFS", "DRAM", "VGA"],
    correct: 0
  },
  {
    category: "Arranque",
    question: "¿Cuál es el tercer gestor de arranque que aparece en los apuntes?",
    answers: ["GAG", "GPT", "GDDR", "EEPROM"],
    correct: 0
  },
  {
    category: "Arranque",
    question: "¿Qué significa BIOS?",
    answers: ["Basic Input/Output System", "Binary Internal Operating Storage", "Boot Interface Output Setup", "Basic Internet Operating Service"],
    correct: 0
  }
];

let currentIndex = 0;
let activeQuestions = [];
let activeMode = "";
let score = 0;
let streak = 0;
let bestStreak = 0;
let answered = false;

const mainMenu = document.getElementById("mainMenu");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const progressWrap = document.getElementById("progressWrap");
const unitGuide = document.getElementById("unitGuide");
const glossaryScreen = document.getElementById("glossaryScreen");
const questionCount = document.getElementById("questionCount");
const scoreTop = document.getElementById("scoreTop");
const progressBar = document.getElementById("progressBar");
const categoryBadge = document.getElementById("categoryBadge");
const difficultyBadge = document.getElementById("difficultyBadge");
const questionText = document.getElementById("questionText");
const answersElement = document.getElementById("answers");
const streakText = document.getElementById("streakText");
const nextButton = document.getElementById("nextButton");
const restartButton = document.getElementById("restartButton");
const resultMenuButton = document.getElementById("resultMenuButton");
const backToMenuButton = document.getElementById("backToMenuButton");
const portsButton = document.getElementById("portsButton");
const closePortsButton = document.getElementById("closePortsButton");
const portsGallery = document.getElementById("portsGallery");
const internalPortsGallery = document.getElementById("internalPortsGallery");
const closeInternalPortsButton = document.getElementById("closeInternalPortsButton");
const formulaNotice = document.getElementById("formulaNotice");
const deviceChoices = document.getElementById("deviceChoices");
const internalDeviceChoices = document.getElementById("internalDeviceChoices");

const portDevices = [
  { port: "USB tipo A", correct: "Pendrive o ratón", options: ["Pendrive o ratón", "Pantalla VGA", "Altavoz analógico", "Impresora paralela"] },
  { port: "PS/2", correct: "Ratón o teclado antiguo", options: ["Ratón o teclado antiguo", "Monitor HDMI", "Disco SATA", "Red Ethernet"] },
  { port: "DE-9 / DB-9 serie", correct: "Ratón serie o módem antiguo", options: ["Ratón serie o módem antiguo", "Monitor VGA", "Impresora paralela", "Auriculares"] },
  { port: "DB-25 paralelo", correct: "Impresora paralela antigua", options: ["Impresora paralela antigua", "Ratón serie", "Monitor VGA", "Teclado PS/2"] },
  { port: "DE-15 / DB-15 VGA", correct: "Monitor VGA", options: ["Monitor VGA", "Ratón serie", "Impresora paralela", "Cable Ethernet"] },
  { port: "DVI", correct: "Monitor digital o analógico", options: ["Monitor digital o analógico", "Ratón serie", "Teclado PS/2", "Auriculares"] },
  { port: "HDMI", correct: "Monitor o televisión", options: ["Monitor o televisión", "Ratón serie", "RJ-45", "Altavoz analógico"] },
  { port: "Audio jack 3.5 mm", correct: "Auriculares o micro", options: ["Auriculares o micro", "Monitor VGA", "Pendrive", "Teclado antiguo"] },
  { port: "RCA / cinch", correct: "Audio estéreo o vídeo compuesto", options: ["Audio estéreo o vídeo compuesto", "Red Ethernet", "Almacenamiento SATA", "Ratón PS/2"] },
  { port: "Salida óptica / TOSLINK", correct: "Audio digital por fibra óptica", options: ["Audio digital por fibra óptica", "Vídeo VGA", "Pendrive", "Cable telefónico"] },
  { port: "FireWire / IEEE 1394", correct: "Vídeo o periférico antiguo rápido", options: ["Vídeo o periférico antiguo rápido", "Cable Ethernet", "Monitor HDMI", "Unidad SATA interna"] },
  { port: "RJ-45 / Ethernet", correct: "Cable de red", options: ["Cable de red", "Cable de vídeo VGA", "Ratón PS/2", "Tarjeta de sonido"] },
  { port: "USB tipo C", correct: "Carga, datos o vídeo", options: ["Carga, datos o vídeo", "Monitor DVI antiguo", "Ratón PS/2", "Audio RCA"] },
  { port: "SATA interno (7 pines)", correct: "HDD o SSD interno (cable de datos)", options: ["HDD o SSD interno (cable de datos)", "Disco externo por eSATA", "Monitor VGA", "Teclado PS/2"] },
  { port: "eSATA externo", correct: "Unidad SATA externa sin alimentación", options: ["Unidad SATA externa sin alimentación", "Unidad alimentada por el puerto", "RAM interna", "Ratón serie"] },
  { port: "eSATAp externo", correct: "Unidad externa con datos y alimentación", options: ["Unidad externa con datos y alimentación", "Datos externos sin alimentación", "Cable paralelo", "Monitor VGA"] }
];

const internalPortDevices = [
  { port: "Socket PGA", correct: "Procesador con patillas que se insertan en la placa", options: ["Procesador con patillas que se insertan en la placa", "Memoria RAM", "Disco SATA", "Fuente de alimentación"] },
  { port: "Socket LGA", correct: "Procesador con contactos que quedan sobre el socket", options: ["Procesador con contactos que quedan sobre el socket", "Tarjeta gráfica PCIe", "Cable IDE", "Pila CMOS"] },
  { port: "AMD AM4", correct: "Socket PGA compatible con varios procesadores AMD", options: ["Socket PGA compatible con varios procesadores AMD", "Socket LGA Intel", "Puerto SATA", "Conector ATX 20"] },
  { port: "AMD AM5", correct: "Socket LGA moderno para procesadores AMD", options: ["Socket LGA moderno para procesadores AMD", "Socket PGA antiguo Intel", "Slot ISA", "Conector IDE"] },
  { port: "Intel LGA 1700", correct: "Socket LGA compatible con procesadores Intel actuales", options: ["Socket LGA compatible con procesadores Intel actuales", "Socket PGA AMD", "Disquetera", "Puerto HDMI"] },
  { port: "Puente norte", correct: "Comunica CPU, RAM y slots rápidos", options: ["Comunica CPU, RAM y slots rápidos", "Gestiona solo USB", "Solo alimenta discos", "Controla el audio externo"] },
  { port: "Puente sur", correct: "Gestiona periféricos, SATA, PCI, ISA e IDE", options: ["Gestiona periféricos, SATA, PCI, ISA e IDE", "Conecta directamente CPU y caché", "Sustituye a la RAM", "Alimenta el socket"] },
  { port: "Conector IDE", correct: "Cable plano para discos o unidades ópticas antiguas", options: ["Cable plano para discos o unidades ópticas antiguas", "Memoria DDR", "Vídeo HDMI", "Cable de red"] },
  { port: "Conector SATA interno", correct: "Cable de datos para HDD, SSD o unidad óptica", options: ["Cable de datos para HDD, SSD o unidad óptica", "Cable ATX de 24 pines", "Monitor VGA", "Pila CMOS"] },
  { port: "Slot PCI / PCIe", correct: "Alojamiento de tarjetas internas", options: ["Alojamiento de tarjetas internas", "Conector externo Ethernet", "Socket del procesador", "Fuente de alimentación"] },
  { port: "ATX 24 pines", correct: "Alimentación principal de la placa base", options: ["Alimentación principal de la placa base", "Alimentación solo de la CPU", "Datos SATA", "Vídeo PCI"] },
  { port: "ATX 12 V", correct: "Alimentación auxiliar del procesador", options: ["Alimentación auxiliar del procesador", "Alimentación de los altavoces", "Datos IDE", "Señal VGA"] }
];

function renderDeviceChoices() {
  deviceChoices.innerHTML = "";
  portDevices.forEach((item) => {
    const card = document.createElement("article");
    card.className = "device-choice";
    card.innerHTML = `<h3>${item.port}</h3><div class="device-options"></div>`;
    const optionsElement = card.querySelector(".device-options");

    shuffle(item.options).forEach((option) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "device-option";
      button.textContent = option;
      button.addEventListener("click", () => {
        if (card.dataset.answered === "true") return;
        card.dataset.answered = "true";
        [...optionsElement.querySelectorAll(".device-option")].forEach((optionButton) => {
          optionButton.disabled = true;
          if (optionButton.textContent === item.correct) {
            optionButton.classList.add("correct");
          }
        });
        if (option !== item.correct) {
          button.classList.add("incorrect");
        }
      });
      optionsElement.appendChild(button);
    });

    deviceChoices.appendChild(card);
  });
}

function renderInternalDeviceChoices() {
  internalDeviceChoices.innerHTML = "";
  internalPortDevices.forEach((item) => {
    const card = document.createElement("article");
    card.className = "device-choice";
    card.innerHTML = `<h3>${item.port}</h3><div class="device-options"></div>`;
    const optionsElement = card.querySelector(".device-options");

    shuffle(item.options).forEach((option) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "device-option";
      button.textContent = option;
      button.addEventListener("click", () => {
        if (card.dataset.answered === "true") return;
        card.dataset.answered = "true";
        [...optionsElement.querySelectorAll(".device-option")].forEach((optionButton) => {
          optionButton.disabled = true;
          if (optionButton.textContent === item.correct) {
            optionButton.classList.add("correct");
          }
        });
        if (option !== item.correct) {
          button.classList.add("incorrect");
        }
      });
      optionsElement.appendChild(button);
    });

    internalDeviceChoices.appendChild(card);
  });
}

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function renderQuestion() {
  const item = activeQuestions[currentIndex];
  answered = false;
  nextButton.disabled = true;
  nextButton.textContent = currentIndex === activeQuestions.length - 1 ? "Ver resultado" : "Siguiente";
  questionCount.textContent = `Pregunta ${currentIndex + 1} de ${activeQuestions.length}`;
  scoreTop.textContent = `${score} pts`;
  progressBar.style.width = `${((currentIndex + 1) / activeQuestions.length) * 100}%`;
  categoryBadge.textContent = item.category;
  difficultyBadge.textContent = `Nivel ${Math.min(3, Math.floor(currentIndex / 7) + 1)}`;
  questionText.textContent = item.question;
  streakText.textContent = `Racha: ${streak}`;
  formulaNotice.textContent = "";
  formulaNotice.classList.add("hidden");

  const entries = item.answers.map((text, index) => ({ text, index }));
  const shuffled = shuffle(entries);
  answersElement.innerHTML = "";

  shuffled.forEach((entry, position) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer";
    button.dataset.answerIndex = entry.index;
    button.innerHTML = `
      <span class="answer-letter">${String.fromCharCode(65 + position)}</span>
      <span>${entry.text}</span>
    `;
    button.addEventListener("click", () => selectAnswer(button));
    answersElement.appendChild(button);
  });
}

function selectAnswer(selectedButton) {
  if (answered) return;
  answered = true;
  const item = activeQuestions[currentIndex];
  const chosenIndex = Number(selectedButton.dataset.answerIndex);
  const buttons = [...answersElement.querySelectorAll(".answer")];

  buttons.forEach((button) => {
    button.disabled = true;
    if (Number(button.dataset.answerIndex) === item.correct) {
      button.classList.add("correct");
    }
  });

  if (chosenIndex === item.correct) {
    correctCount++;
    streak++;
    bestStreak = Math.max(bestStreak, streak);
    score += 100 + Math.min(streak - 1, 5) * 20;
  } else {
    streak = 0;
    selectedButton.classList.add("incorrect");
  }

  if (item.formula) {
    formulaNotice.textContent = item.formula;
    formulaNotice.classList.remove("hidden");
  }
  scoreTop.textContent = `${score} pts`;
  streakText.textContent = `Racha: ${streak}`;
  nextButton.disabled = false;
}

function showResults() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  portsGallery.classList.add("hidden");
  internalPortsGallery.classList.add("hidden");
  portsButton.classList.add("hidden");
  document.getElementById("finalScore").textContent = score;
  document.getElementById("correctAnswers").textContent = `${getCorrectCount()}/${activeQuestions.length}`;
  document.getElementById("bestStreak").textContent = bestStreak;

  const correct = getCorrectCount();
  const resultTitle = document.getElementById("resultTitle");
  const resultMessage = document.getElementById("resultMessage");
  if (correct >= Math.ceil(activeQuestions.length * 0.85)) {
    resultTitle.textContent = "¡Dominas el tema!";
  } else if (correct >= Math.ceil(activeQuestions.length * 0.5)) {
    resultTitle.textContent = "¡Buen trabajo!";
  } else {
    resultTitle.textContent = "Sigue repasando";
  }
  resultMessage.textContent = `Has acertado ${correct} de ${activeQuestions.length} preguntas.`;
}

let correctCount = 0;
function getCorrectCount() {
  return correctCount;
}

nextButton.addEventListener("click", () => {
  if (!answered) return;
  currentIndex++;
  if (currentIndex >= activeQuestions.length) {
    showResults();
  } else {
    renderQuestion();
  }
});

restartButton.addEventListener("click", () => {
  currentIndex = 0;
  score = 0;
  streak = 0;
  bestStreak = 0;
  correctCount = 0;
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  if (activeMode === "ports") {
    portsGallery.classList.remove("hidden");
    portsButton.classList.remove("hidden");
    portsButton.textContent = "Ocultar puertos";
    renderDeviceChoices();
  } else if (activeMode === "internalPorts") {
    internalPortsGallery.classList.remove("hidden");
    portsButton.classList.remove("hidden");
    portsButton.textContent = "Ocultar puertos";
    renderInternalDeviceChoices();
  }
  activeQuestions = shuffle(activeQuestions);
  renderQuestion();
});

function startMode(mode) {
  activeMode = mode;
  if (mode === "guide" || mode === "glossary") {
    mainMenu.classList.add("hidden");
    quizScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    portsGallery.classList.add("hidden");
    internalPortsGallery.classList.add("hidden");
    unitGuide.classList.toggle("hidden", mode !== "guide");
    glossaryScreen.classList.toggle("hidden", mode !== "glossary");
    progressWrap.classList.add("hidden");
    backToMenuButton.classList.remove("hidden");
    portsButton.classList.add("hidden");
    return;
  }

  if (mode === "ports") {
    activeQuestions = portDevices.map((item) => ({
      category: "Puertos externos",
      question: `¿Qué dispositivo o cable conectarías al puerto ${item.port}?`,
      answers: item.options,
      correct: item.options.indexOf(item.correct)
    }));
  } else if (mode === "internalPorts") {
    activeQuestions = internalPortDevices.map((item) => ({
      category: "Puertos internos",
      question: `¿Cuál es la función del elemento ${item.port}?`,
      answers: item.options,
      correct: item.options.indexOf(item.correct)
    }));
  } else if (mode === "frequency") {
    activeQuestions = [...frequencyQuestions];
  } else if (mode === "units") {
    activeQuestions = [...unitQuestions];
  } else {
    activeQuestions = [...definitionQuestions];
  }

  activeQuestions = shuffle(activeQuestions);
  currentIndex = 0;
  score = 0;
  streak = 0;
  bestStreak = 0;
  correctCount = 0;
  mainMenu.classList.add("hidden");
  unitGuide.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  resultScreen.classList.add("hidden");
  progressWrap.classList.remove("hidden");
  backToMenuButton.classList.remove("hidden");
  portsGallery.classList.toggle("hidden", mode !== "ports");
  internalPortsGallery.classList.toggle("hidden", mode !== "internalPorts");
  portsButton.classList.toggle("hidden", mode !== "ports" && mode !== "internalPorts");
  if (mode === "ports") {
    portsButton.textContent = "Ocultar puertos";
    renderDeviceChoices();
  } else if (mode === "internalPorts") {
    portsButton.textContent = "Ocultar puertos";
    renderInternalDeviceChoices();
  } else {
    portsGallery.classList.add("hidden");
    internalPortsGallery.classList.add("hidden");
  }
  renderQuestion();
}

function returnToMenu() {
  mainMenu.classList.remove("hidden");
  unitGuide.classList.add("hidden");
  glossaryScreen.classList.add("hidden");
  quizScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  portsGallery.classList.add("hidden");
  internalPortsGallery.classList.add("hidden");
  progressWrap.classList.add("hidden");
  backToMenuButton.classList.add("hidden");
  portsButton.classList.add("hidden");
}

portsButton.addEventListener("click", () => {
  const gallery = activeMode === "internalPorts" ? internalPortsGallery : portsGallery;
  gallery.classList.toggle("hidden");
  portsButton.textContent = gallery.classList.contains("hidden") ? "Ver puertos" : "Ocultar puertos";
  if (!gallery.classList.contains("hidden")) {
    gallery.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

closePortsButton.addEventListener("click", () => {
  portsGallery.classList.add("hidden");
  portsButton.textContent = "Ver puertos";
});

closeInternalPortsButton.addEventListener("click", () => {
  internalPortsGallery.classList.add("hidden");
  portsButton.textContent = "Ver puertos";
});

document.querySelectorAll(".menu-option").forEach((button) => {
  button.addEventListener("click", () => startMode(button.dataset.mode));
});
backToMenuButton.addEventListener("click", returnToMenu);
resultMenuButton.addEventListener("click", returnToMenu);
document.getElementById("guideMenuButton").addEventListener("click", returnToMenu);
document.getElementById("glossaryMenuButton").addEventListener("click", returnToMenu);

quizScreen.classList.add("hidden");
