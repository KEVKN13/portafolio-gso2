
/* ---------------------------------------------------------------- 1. PORTADA */
const PERFIL = {
  universidad: "Universidad Tecnológica de Panamá",
  centro: "Centro Regional De Bocas Del Toro",
  facultad: "Facultad de Sistemas Computacionales",
  carrera: "Licenciatura en Ciberseguridad",
  asignatura: "Gestión de Sistemas Operativos II",
  titulo: "Portafolio Virtual de Evidencias de Aprendizaje",
  estudiante: "Kevin Serrano",
  cedula: "1-758-360",
  docente: "Zuleyka Blandford",
  semestre: "II Semestre · 2026",
  entrega: "4 de diciembre de 2026"
};

/* ----------------------------------------------------------- 2. INTRODUCCIÓN */
const INTRODUCCION = {
  parrafos: [
    "Este portafolio reúne las actividades que desarrollé durante el semestre en la asignatura Gestión de Sistemas Operativos II. La idea es mostrar el trabajo completo, en orden, desde las primeras clases con Linux hasta el proyecto final con servicios de red funcionando.",
    "Los contenidos están organizados en cinco módulos: introducción a Linux, sistema de archivos, administración de usuarios y permisos, administración de servicios de red, y seguridad, monitoreo y mantenimiento. Cada módulo tiene sus actividades con capturas de pantalla y un resumen de lo que aprendí en cada una.",
    "Documentar las actividades me obligó a releer lo que había hecho y a entender mejor los comandos que usaba. Varias veces encontré errores que en su momento solo había arreglado sin saber por qué, y al escribir el resumen terminé de comprenderlos. Además, el portafolio queda como material de consulta para otras prácticas con servidores Linux."
  ]
};

/* ------------------------------------------------- 3. MÓDULOS Y ACTIVIDADES */
const MODULOS = [
  {
    id: "mod1",
    numero: "I",
    titulo: "Introducción a Linux",
    descripcion:
      "Investigaciones, actividades de clase y prácticas relacionadas con distribuciones Linux, instalación de sistemas operativos y comandos básicos.",
    actividades: [
      {
        nombre: "Glosario #1",
        fecha: "lunes, 7 de septiembre de 2026",
        objetivo:
          "Investigar 25 términos del Módulo I y explicar cada uno con una definición corta, una imagen y un ejemplo de uso en Linux.",
        descripcion:
          "Busqué 25 palabras del módulo: Software libre, kernel, Licencia GPL, shell, Distribución, shell, Comando, Opciones, Argumentos, Case-sensitive, entre otras. Las ordené alfabéticamente en una tabla de tres columnas: término, definición y ejemplo. Para las imágenes usé iconos y capturas de la terminal de la máquina virtual. Al final agregué una portada y las referencias en formato APA.",
        capturas: [
          { archivo: "img/m1-glosario-01.png", pie: "Tabla del glosario con los 25 términos, su definición y su ejemplo." },
          { archivo: "img/m1-glosario-02.png", pie: "Ejemplo de un comando del glosario ejecutado en la terminal." }
        ],
        aprendido:
          "Este glosario me sirvió para ordenar el vocabulario del módulo, porque al principio confundía palabras que suenan parecido. Ahora sé que el kernel es el núcleo del sistema y que la distribución es el conjunto de programas que lo acompañan. También entendí que la terminal y la shell no son lo mismo: la terminal es la ventana y la shell es el programa que interpreta los comandos. Poner un ejemplo en cada término me ayudó a relacionar la teoría con algo que ya había usado en la máquina virtual. Buscar en la documentación oficial fue más lento que buscar en cualquier página, pero la información era más confiable.",
        dificultades:
          "Algunos términos se parecían mucho, como shell, consola y terminal, y al inicio puse definiciones casi iguales. Los comparé con el comando man y con lo que veía en la máquina virtual hasta que la diferencia quedó clara. También tuve que recortar definiciones que había copiado muy largas y dejarlas con mis propias palabras."
      },
      {
        nombre: "Laboratorio N.º 1: Instalación y configuración de Ubuntu Desktop y Ubuntu Server",
        fecha: "lunes, 14 de septiembre de 2026",
        objetivo:
          "Instalar y configurar Ubuntu Desktop 26.04 y Ubuntu Server 26.04 en VirtualBox con los recursos indicados, actualizar los paquetes y comprobar la conectividad entre cliente y servidor.",
        descripcion:
          "Creé dos máquinas virtuales en VirtualBox. El cliente quedó con 4 GB de RAM, 1 núcleo, disco de 50 GB y adaptador en modo puente. El servidor quedó con 4 GB de RAM, 1 núcleos, disco de 50 GB y dos adaptadores: NAT para internet y puente para la red del laboratorio. Instalé los dos sistemas desde las imágenes ISO, creé el usuario y verifiqué la versión con cat /etc/os-release. Después actualicé con sudo apt update y sudo apt upgrade, revisé las interfaces con ip -br addr y la ruta con ip route. Por último probé internet con ping -c 4 1.1.1.1 y la comunicación entre las máquinas con ping hacia la IP del otro equipo.",
        capturas: [
          { archivo: "img/m1-lab1-01.png", pie: "Configuración de recursos de la máquina virtual del cliente." },
          { archivo: "img/m1-lab1-02.png", pie: "Configuración de los dos adaptadores de red del servidor." },
          { archivo: "img/m1-lab1-03.png", pie: "Instalación de Ubuntu Server desde la imagen ISO." },
          { archivo: "img/m1-lab1-04.png", pie: "Salida de sudo apt update y sudo apt upgrade." },
          { archivo: "img/m1-lab1-05.png", pie: "Direcciones IP y prueba de ping entre cliente y servidor." }
        ],
        aprendido:
          "Con este laboratorio entendí cómo se arma un entorno de pruebas completo sin tocar el equipo real. Aprendí a asignar recursos en VirtualBox y a notar cuándo una máquina va a quedar lenta por tener poca memoria. También comprendí la diferencia entre el adaptador NAT y el puente: el NAT sale a internet y el puente permite que las máquinas se vean entre ellas en la misma red. Los comandos apt update y apt upgrade dejaron de ser algo que copiaba de una guía, porque entendí que uno actualiza la lista y el otro instala las versiones nuevas. Las pruebas con ip addr, ip route y ping se volvieron mi forma normal de revisar una red antes de seguir.",
        dificultades:
          "Lo primero que falló fue el arranque de las máquinas, porque la ISO no estaba montada en la unidad correcta. La cargué otra vez en el controlador óptico y el instalador inició. Después el cliente no hacía ping al servidor: los dos adaptadores puente estaban en interfaces físicas distintas y además el servidor tenía la IP del NAT como principal. Los puse en la misma interfaz, revisé con ip addr la dirección del adaptador puente y la prueba funcionó."
      }
    ]
  },

  {
    id: "mod2",
    numero: "II",
    titulo: "Sistema de archivos en Linux",
    descripcion:
      "Actividades relacionadas con directorios, archivos, comandos de administración, filtros, redirecciones, compresión, respaldos y editor vi.",
    actividades: [
      {
        nombre: "Investigación Grupal N.º 1: administración y gestión del sistema de archivos en Linux",
        fecha: "jueves, 24 de septiembre de 2026",
        objetivo:
          "Investigar la estructura del sistema de archivos en Linux, los comandos de administración de archivos y directorios, los filtros, las redirecciones, la compresión y el editor vi.",
        descripcion:
          "Fue una investigación en grupo de cuatro personas. Repartimos los temas: estructura del sistema de archivos, operaciones con directorios y archivos, visualización de contenido, filtros, redirecciones, compresión y editor vi. Cada uno buscó información en documentación oficial y manuales, y armamos un documento con introducción, objetivos, desarrollo y una tabla comparativa de comandos (pwd, cd, ls, rmdir, rm, cat, more, less, head, tail, grep, sort, tar, zip, unzip y rsync). Yo me encargué de los filtros y las tuberías y de unificar la tabla. Cerramos con el análisis grupal, las conclusiones y la bibliografía en APA 7.",
        capturas: [
          { archivo: "img/m2-inv1-01.png", pie: "índice del documento de investigación." },
          { archivo: "img/m2-inv1-02.png", pie: "Tabla comparativa de comandos incluida en el informe." }
        ],
        aprendido:
          "La investigación me mostró que el sistema de archivos no es solo un conjunto de carpetas, sino una estructura con una función definida para cada directorio. Entendí para qué sirven /etc, /var, /home y /tmp, y por qué no se debe guardar información propia en carpetas del sistema. También comprendí la diferencia entre ruta absoluta y relativa, que antes usaba sin pensar. Al comparar cat, less y head dejó de ser memorizar sintaxis y pasó a ser elegir la herramienta según el tamaño del archivo. Las tuberías fueron lo que más me costó y a la vez lo que más me sirvió, porque con dos comandos sencillos se filtra y se ordena la misma información.",
        dificultades:
          "El primer problema fue de organización: al principio cada uno escribía con su propio formato y el documento quedaba desordenado. Acordamos una plantilla y un mismo tipo de letra. En lo técnico me costó entender la diferencia entre > y >>, y tuve que probarlo varias veces en la máquina virtual para ver que el primero reemplaza el contenido y el segundo lo agrega. También nos costó citar en APA porque casi todo estaba en documentación en línea; al final usamos las fuentes oficiales y las ordenamos."
      },
      {
        nombre: "Laboratorio #2: implementación y administración del sistema de archivos en una distribución Linux",
        fecha: "jueves, 15 de octubre de 2026",
        objetivo:
          "Aplicar los comandos de administración del sistema de archivos creando la estructura de un servidor académico, con archivos, filtros, redirecciones, respaldos y uso del editor vi.",
        descripcion:
          "Trabajamos en grupo sobre Ubuntu en la máquina virtual. Identificamos la distribución con cat /etc/os-release, el nombre del equipo con hostname y el usuario con whoami. Creamos la estructura gestion_academica con las carpetas estudiantes, docentes, asignaturas, documentos y respaldos, y dentro de asignaturas creamos sistemas_operativos, redes y ciberseguridad usando mkdir -p. Después creamos estudiantes.txt, docentes.txt, asignaturas.txt e inventario.txt con datos ficticios, y practicamos cp, mv y rm. Probamos cat, less, head y tail, buscamos con grep -i y ordenamos con sort. Hicimos pruebas de redirección con > y >> y varias tuberías, como cat estudiantes.txt | sort. Al final empaquetamos con tar, comprimimos con zip, sincronizamos con rsync hacia la carpeta de respaldos y editamos un archivo con vi usando el modo comando y el modo inserción.",
        capturas: [
          { archivo: "img/m2-lab2-01.png", pie: "Estructura de directorios creada y comprobada con ls." },
          { archivo: "img/m2-lab2-02.png", pie: "Redirecciones y tuberías aplicadas a los archivos." },
          { archivo: "img/m2-lab2-03.png", pie: "Sincronización con rsync." }
        ],
        aprendido:
          "Esta práctica fue la que más me hizo usar la terminal de forma seguida. Aprendí a crear una estructura completa de carpetas de una sola vez con mkdir -p y a comprobar el resultado con ls -l. También entendí la diferencia entre copiar, mover y renombrar, y sobre todo el riesgo de usar rm -r sin revisar la ruta. Los filtros y las tuberías cambiaron mi forma de leer archivos, porque ya no abro todo el documento sino que busco la línea que necesito. Con tar, zip y rsync entendí que comprimir no es lo mismo que respaldar, ya que uno reduce el tamaño y el otro mantiene una copia actualizada. Por último, vi dejó de darme miedo cuando aprendí a entrar al modo inserción y a salir guardando con :wq.",
        dificultades:
          "El primer error fue ejecutar tar desde la carpeta equivocada, por lo que el respaldo guardó rutas completas y al extraerlo se creaba otra estructura de carpetas. Lo repetí desde el directorio padre y quedó bien. Con rsync no funcionaba la copia porque escribía mal la ruta de destino: apuntaba a una carpeta que no existía. Lo resolví creando primero el destino y revisando con ls. Con vi tardé en entender los modos, porque intentaba escribir en modo comando y no pasaba nada, hasta que usé la tecla i."
      }
    ]
  },

  {
    id: "mod3",
    numero: "III",
    titulo: "Administración de usuarios, grupos y permisos",
    descripcion:
      "Laboratorios, investigaciones y prácticas de creación de usuarios, grupos, asignación de privilegios y administración de permisos.",
    actividades: [
      {
        nombre: "Laboratorio N.º 3: administración de usuarios, grupos y permisos en Linux",
        fecha: "jueves, 29 de octubre de 2026",
        objetivo:
          "Crear usuarios y grupos, asignar propietarios y permisos con chmod, chown y chgrp, y comprobar el acceso desde Arch Desktop mediante SSH.",
        descripcion:
          "En Arch Server creé los usuarios admin01, docente01, docente02 y estudiante01 con adduser, y los grupos administracion, docentes y estudiantes con groupadd. Asigné cada usuario a su grupo con usermod -aG y verifiqué con id y groups. Luego armé la estructura /srv/institucion con las carpetas de administracion, docentes (materiales y evaluaciones) y estudiantes, y coloqué archivos de prueba. Cambié los propietarios con chown -R y los grupos con chgrp. Apliqué permisos octales: 700 a administracion, 770 a docentes, 750 a estudiantes, 600 a informe.txt y parcial.txt, y 640 a guia.txt. Probé el acceso con su - docente01 y su - estudiante01, y después instalé openssh-server para conectarme desde Arch Desktop con ssh docente01@IP y comprobar el acceso permitido y el denegado.",
        capturas: [
          { archivo: "img/m3-lab3-01.png", pie: "Creación de usuarios." },
          { archivo: "img/m3-lab3-02.png", pie: "Estructura de directorios." },
          { archivo: "img/m3-lab3-03.png", pie: "Prueba de acceso permitido y acceso denegado." },
          { archivo: "img/m3-lab3-04.png", pie: "Conexión SSH desde Arch Desktop al servidor." }
        ],
        aprendido:
          "Este laboratorio me hizo entender que los permisos se leen de izquierda a derecha y que cada terna es para el propietario, el grupo y los demás. Antes copiaba números como 777 sin saber qué estaba permitiendo. Ahora sé que 700 deja el directorio solo para el dueño y que 770 comparte con el grupo, que es justo lo que necesitaba el área de docentes. También comprendí la diferencia entre chown, que cambia el dueño, y chgrp, que cambia solo el grupo. Las pruebas con su - fueron la parte más útil, porque ahí se ve si el permiso funciona de verdad. Además, conectar por SSH me mostró que la administración real de un servidor se hace desde otro equipo.",
        dificultades:
          "El problema más común fue el acceso denegado aunque los permisos del directorio estaban bien. La causa era el permiso del directorio superior /srv/institucion, que no dejaba recorrer las carpetas internas. Ajusté ese permiso y el acceso funcionó. También la conexión SSH fue rechazada al inicio porque el servicio estaba instalado pero no activo; lo levanté con systemctl enable --now ssh y revisé su estado. Por último, al probar con su - me equivoqué de contraseña varias veces por escribir mal el usuario."
      },
      {
        nombre: "Investigación #2: administración de propietarios y grupos de archivos (Padlet, grupo 4)",
        fecha: "jueves, 29 de octubre de 2026,",
        objetivo:
          "Investigar la administración de propietarios y grupos de archivos en Linux, con los comandos chown y chgrp, y presentarlo en un Padlet.",
        descripcion:
          "Al grupo 4 le correspondió el tema de propietarios y grupos de archivos. Investigué qué es el propietario y qué es el grupo propietario, cómo se muestran con ls -l y cómo se cambian con chown y chgrp, incluyendo la opción -R. Armamos un Padlet con título e integrantes, introducción, desarrollo teórico, sintaxis de los comandos, tres ejemplos aplicados a las carpetas institucionales del laboratorio, una imagen de apoyo, la aplicación en un caso real, tres conclusiones y tres referencias en APA 7. Al final expusimos el tema entre todos los integrantes.",
        capturas: [
          { archivo: "img/m3-inv2-01.png", pie: "Publicación del Padlet con el tema del grupo 4." },
        ],
        aprendido:
          "Con este tema entendí que la propiedad de un archivo y sus permisos son cosas distintas, aunque trabajen juntas. Un archivo puede tener permisos correctos y aun así dar problemas si el dueño o el grupo no son los que se necesitan. Aprendí que chown cambia el dueño y puede cambiar el grupo al mismo tiempo con la forma usuario:grupo, mientras que chgrp solo mueve el grupo. La opción -R me quedó clara al ver que aplica el cambio a todo lo que está dentro de una carpeta. También vi por qué es peligroso usarla sobre directorios del sistema. Preparar los ejemplos me obligó a probarlos en la máquina virtual antes de publicarlos.",
        dificultades:
          "Al principio confundía chown con chmod y en el Padlet expliqué dos veces lo mismo. Lo separé con una tabla: chown cambia el dueño y chmod cambia los permisos. También tuve problemas con la opción -R, porque la apliqué a una carpeta equivocada y cambié el dueño de archivos que no debía; lo corregí volviendo a asignar el propietario original. En la presentación se me olvidó un ejemplo y tuve que improvisarlo, pero lo expliqué con la terminal abierta."
      }
    ]
  },

  {
    id: "mod4",
    numero: "IV",
    titulo: "Administración de servicios de red",
    descripcion:
      "Configuración de red, DHCP, SSH, Samba y conectividad cliente-servidor. Las prácticas se realizaron sobre Arch Linux, dentro del proyecto final.",
    actividades: [
      {
        nombre: "Práctica de configuración de servidor DHCP",
        fecha: "Sin Fecha",
        objetivo:
          "Configurar un servidor DHCP que entregue direcciones IP automáticamente a los equipos de la red del proyecto.",
        descripcion:
          "En el servidor del proyecto puse una dirección IP fija en la interfaz de la red interna y dejé el adaptador NAT para las actualizaciones. Instalé el servicio DHCP con pacman, edité su archivo de configuración indicando la subred, la máscara, el rango de direcciones y la puerta de enlace, y activé el servicio con systemctl. En el cliente puse la tarjeta en modo automático y comprobé con ip addr que recibió una dirección dentro del rango. Al final hice ping entre cliente y servidor y revisé el estado del servicio con systemctl status.",
        capturas: [
          { archivo: "img/m4-dhcp-01.png", pie: "Configuración del rango de direcciones del servidor DHCP." },
          { archivo: "img/m4-dhcp-02.png", pie: "Cliente con dirección IP asignada por DHCP y prueba de ping." }
        ],
        aprendido:
          "Aprendí cómo funciona el proceso DORA, que es el intercambio de mensajes con el que el cliente pide y recibe la dirección. Antes pensaba que el DHCP solo repartía IP, pero también entrega la máscara, la puerta de enlace y el servidor DNS. Configurar el rango me hizo entender por qué no se deben entregar direcciones que ya están ocupadas por equipos fijos. También comprobé que el servicio debe estar activo y habilitado, porque si solo se inicia una vez, al reiniciar se pierde. Revisar los registros del servicio fue la forma más rápida de saber por qué no arrancaba.",
        dificultades:
          "El servicio no iniciaba porque el archivo de configuración tenía un error de sintaxis en una línea. Lo revisé con la ayuda del propio servicio y lo corregí. Después el cliente seguía con la dirección vieja, así que renové la concesión y reinicié el adaptador. También tuve que indicar la interfaz correcta, porque el servidor tiene dos adaptadores y al inicio tomó la del NAT."
      },
      {
        nombre: "Práctica de acceso remoto con SSH",
        fecha: "Sin fecha",
        objetivo:
          "Habilitar el acceso remoto seguro al servidor por SSH y comprobar la identidad y los permisos del usuario conectado.",
        descripcion:
          "Instalé OpenSSH en el servidor del proyecto, habilité el servicio con systemctl enable --now sshd y confirmé que estaba escuchando. Desde el cliente me conecté con ssh usuario@IP usando la dirección de la red interna, acepté la clave del servidor la primera vez y comprobé con whoami e id qué usuario estaba usando. También revisé con ls -l que desde la sesión remota se respetaban los permisos de las carpetas del proyecto, y probé una cuenta sin privilegios para ver el acceso denegado.",
        capturas: [
          { archivo: "img/m4-ssh-01.png", pie: "Estado del servicio SSH activo en el servidor." },
          { archivo: "img/m4-ssh-02.png", pie: "Conexión remota desde el cliente con whoami e id." }
        ],
        aprendido:
          "Con SSH entendí cómo se administra un servidor sin estar frente a él. Aprendí que la primera conexión pide aceptar la huella del servidor y que eso sirve para evitar suplantaciones. También comprendí que el usuario remoto conserva sus permisos, así que si la cuenta no puede leer una carpeta de forma local, tampoco puede hacerlo por SSH. Ver el nombre del servidor en el prompt fue la prueba de que la conexión estaba activa. Ahora uso SSH para casi todo en lugar de ir a la ventana de la máquina virtual.",
        dificultades:
          "La conexión fue rechazada varias veces porque el servicio estaba instalado pero apagado. Lo levanté y lo habilité para que arrancara solo. Luego me equivoqué con la dirección IP y usé la del NAT, que no corresponde a la red del proyecto. También apareció un aviso de clave del servidor cambiada después de reinstalar la máquina, y lo resolví borrando la entrada vieja del archivo de claves conocidas."
      },
      {
        nombre: "Práctica de recursos compartidos con Samba",
        fecha: "Sin fecha",
        objetivo:
          "Compartir carpetas del servidor con el protocolo SMB y controlar el acceso según el usuario y sus permisos.",
        descripcion:
          "Instalé Samba en el servidor del proyecto, agregué las cuentas con smbpasswd y configuré los recursos compartidos en el archivo smb.conf: una carpeta para docentes, una para estudiantes y una pública. En cada recurso indiqué la ruta, si es visible y qué usuarios pueden entrar. Verifiqué la sintaxis antes de reiniciar el servicio y levanté samba y nmb. Desde el cliente abrí el explorador de archivos, entré con la IP del servidor, inicié sesión con cada usuario y comprobé qué carpetas se veían y cuáles daban error. También revisé los permisos de Linux con ls -l, porque los dos controles tienen que coincidir.",
        capturas: [
          { archivo: "img/m4-samba-01.png", pie: "Configuración de los recursos compartidos en smb.conf." },
          { archivo: "img/m4-samba-02.png", pie: "Carpetas del servidor abiertas desde el cliente." }
        ],
        aprendido:
          "Entendí que compartir una carpeta por red no es solo configurar Samba, porque el sistema de archivos tiene sus propios permisos. Si el usuario no tiene permiso en Linux, el recurso compartido no sirve aunque esté bien escrito en el archivo de configuración. Aprendí a crear usuarios de Samba separados de los usuarios del sistema y a probar la configuración antes de reiniciar el servicio. Ver las carpetas desde el cliente fue la parte que más me gustó, porque ahí se ve el trabajo terminado. También comprendí que la carpeta pública debe ser de lectura para todos y de escritura solo para el administrador.",
        dificultades:
          "Al inicio el cliente veía el servidor pero pedía contraseña una y otra vez. El problema era que el usuario no tenía contraseña de Samba, solo la del sistema. Lo agregué con smbpasswd y entró. Después una carpeta aparecía vacía aunque tenía archivos: los permisos de Linux eran del grupo equivocado. Ajusté chown y chmod y se resolvió. También revisé el firewall, porque el puerto del servicio estaba bloqueado."
      }
    ]
  },

  {
    id: "mod5",
    numero: "V",
    titulo: "Seguridad, monitoreo y mantenimiento",
    descripcion:
      "Actividades relacionadas con seguridad, procesos, monitoreo, registros, automatización, respaldos y mantenimiento de Ubuntu Server.",
    actividades: [
      {
        nombre: "Práctica de administración de servicios y monitoreo con systemctl",
        fecha: "Sin Fecha",
        objetivo:
          "Administrar y monitorear los servicios del servidor con systemctl y revisar sus registros con journalctl.",
        descripcion:
          "Revisé los servicios del servidor con systemctl status, list-units y list-units --failed. Practiqué start, stop, restart, enable y disable con servicios de prueba, y comprobé que después de reiniciar la máquina un servicio habilitado sigue activo y uno no habilitado no. Consulté los registros con journalctl, filtré por un servicio con journalctl -u y busqué los errores de las últimas ejecuciones con las opciones de fecha y de fin del archivo. Con lo que encontraba corregía la configuración y volvía a probar el servicio.",
        capturas: [
          { archivo: "img/m5-systemctl-01.png", pie: "Estado del servicio y diferencia entre activo y habilitado." },
          { archivo: "img/m5-systemctl-02.png", pie: "Registros de un servicio consultados con journalctl." }
        ],
        aprendido:
          "Aprendí la diferencia entre que un servicio esté activo y que esté habilitado, que fue lo que más me confundía. Activo quiere decir que está corriendo ahora, y habilitado que arranca solo al iniciar el sistema. Ahora reviso el estado antes de tocar una configuración y después de cambiarla, porque así sé si el cambio funcionó. journalctl se volvió mi herramienta para buscar el motivo de un fallo, ya que el mensaje de error casi siempre está en el registro. También entendí que reiniciar el servicio es distinto a recargar la configuración.",
        dificultades:
          "Al principio apagaba un servicio y no entendía por qué volvía después del reinicio: estaba habilitado. Lo deshabilité y quedó como esperaba. Con journalctl me perdía en el paginador; usé las opciones para ver solo las últimas líneas y filtrar por un servicio. También reinicié el servicio equivocado una vez porque los nombres se parecían, y desde entonces leo el nombre completo antes de escribir el comando."
      },
      {
        nombre: "Resumen de los Módulos IV y V",
        fecha: "lunes, 30 de noviembre de 2026  ",
        objetivo:
          "Resumir de forma individual los contenidos de los Módulos IV y V, incluyendo servicios de red, seguridad, monitoreo, automatización y mantenimiento.",
        descripcion:
          "Leí el material de los dos módulos y armé un resumen por tema: fundamentos de red, configuración de interfaces, DHCP, SSH, Samba, administración con systemctl y journalctl, seguridad, firewall, procesos, monitoreo, registros, automatización con cron, respaldos y mantenimiento. En cada tema escribí la idea principal, los comandos usados y un ejemplo aplicado a Ubuntu Server, con al menos tres ejemplos por módulo. Agregué un cuadro comparativo entre la administración de servicios del Módulo IV y las tareas de seguridad y mantenimiento del Módulo V, tres conclusiones personales y las referencias en APA 7.",
        capturas: [
          { archivo: "img/m5-resumen-01.png", pie: "Primera parte del resumen con los temas del Módulo IV." },
          { archivo: "img/m5-resumen-02.png", pie: "Cuadro comparativo y conclusiones del resumen." }
        ],
        aprendido:
          "El resumen me ayudó a ver que los dos módulos están conectados. Un servicio de red mal configurado es un problema de seguridad, y la única forma de detectarlo es con monitoreo y registros. Aprendí a explicar los temas con mis palabras en lugar de copiar el material, y eso me obligó a estudiar más. También entendí que el mantenimiento no es solo limpiar archivos, sino actualizar, revisar servicios, verificar respaldos y comprobar que todo sigue funcionando. Las conclusiones las escribí pensando en un servidor real y no solo en la nota.",
        dificultades:
          "El material era bastante y al principio quería escribir todo, hasta que vi que el resumen iba a quedar más largo que el original. Tuve que elegir una idea principal por tema y dejar los detalles en los ejemplos. También me costó ordenar el cuadro comparativo, porque los temas no se corresponden uno a uno; lo resolví agrupando por función."
      }
    ]
  }
];

/* ------------------------------------------------------ 4. PROYECTO FINAL */
const PROYECTO = {
  titulo: "Proyecto final: implementación y administración de un servidor Linux con servicios de red",
  descripcion:
    "Infraestructura cliente-servidor montada sobre Arch Linux, con DHCP, usuarios y permisos, Samba y SSH. Las prácticas del Módulo IV se realizaron dentro de este proyecto.",
  actividades: [
    {
      nombre: "Proyecto final: servidor con DHCP, Samba y SSH",
      fecha: "viernes, 4 de diciembre de 2026",
      objetivo:
        "Implementar y administrar una infraestructura cliente-servidor con DHCP, usuarios y permisos, Samba y SSH, comprobando el acceso controlado a la información.",
      descripcion:
        "Con el grupo montamos el servidor del proyecto y un cliente de escritorio en la misma red interna de VirtualBox. En el servidor dejé una dirección IP fija, configuré el servicio DHCP con un rango para los clientes y el cliente tomó su dirección automáticamente. Creamos los usuarios admin01, docente01, docente02, estudiante01 y estudiante02 con sus grupos, y la estructura /srv/institucion con las carpetas de administración, docentes, estudiantes y público. Asignamos propietarios y permisos según la política de acceso del proyecto. Después configuramos Samba para publicar las carpetas, con usuarios y contraseñas propias del servicio, y habilitamos SSH para la administración remota. En la sustentación corrimos las pruebas: IP por DHCP, ping, conexión SSH, acceso permitido a docentes, acceso denegado a administración y lectura del comunicado público.",
      capturas: [
        { archivo: "img/m4-dhcp-02.png", pie: "Cliente obteniendo dirección IP del servidor DHCP." },
        { archivo: "img/m4-samba-02.png", pie: "Carpetas compartidas abiertas desde el cliente." },
        { archivo: "img/m4-ssh-02.png", pie: "Conexión SSH con un usuario del proyecto." },
        { archivo: "img/pf-permisos.png", pie: "Usuarios, grupos y permisos verificados en el servidor." }
      ],
      aprendido:
        "El proyecto fue donde se juntó todo lo del semestre. Aprendí que los servicios no funcionan por separado: el DHCP entrega la dirección, SSH permite administrar, Samba comparte y los permisos deciden quién entra. También entendí que un acceso compartido depende de dos configuraciones al mismo tiempo, la de Samba y la del sistema de archivos, y que si una está mal el usuario no puede trabajar. Trabajar en grupo me obligó a explicar lo que hacía, porque de nada sirve configurar algo que no se puede defender en la sustentación. La parte que más me sirvió fue hacer las pruebas en vivo, ya que ahí aparecen los errores que en las capturas no se ven.",
      dificultades:
        "El problema más grande fue que Samba mostraba las carpetas pero no dejaba escribir, porque los permisos de Linux estaban bien en el directorio principal y no en lo que estaba dentro. Lo arreglamos con chown y chmod recursivos revisando el resultado. También el cliente tardó en recibir IP por DHCP, porque el servidor tenía dos adaptadores y la configuración estaba en la interfaz equivocada. Al final, para no fallar en la presentación, dejamos una lista de comprobación con el estado de cada servicio antes de cada prueba."
    }
  ]
};

/* ------------------------------------------------------ 5. REFLEXIÓN FINAL */
const REFLEXION = {
  parrafos: [
    "Al concluir el periodo académico puedo afirmar que lo esencial que adquirí fue vencer el temor hacia la línea de órdenes. Al comenzar redactaba instrucciones copiadas de un manual, ignorando su función, y ante fallos permanecía aguardando asistencia. Hoy comprendo que el sistema posee una coherencia: todo elemento es un fichero, cada tarea tiene un propietario y cada autorización cuenta con una justificación. Ese concepto transformó mi modo operativo, pues ahora no busco retener la respuesta sino localizar el origen del error.",    "Lo que más contribuyó a mi destreza técnica fue el laboratorio sobre usuarios, grupos y permisos junto con las prácticas de servicios de red dentro del proyecto. En aquel primer caso debí verificar con vista propia cómo un permiso incorrecto excluye a un usuario del sistema, logrando distinguir así entre chmod, chown y chgrp. En el segundo observé por vez primera una configuración completa cliente-servidor: el DHCP asignando direcciones, SSH permitiendo acceso remoto y Samba gestionando comparticiones. Allí supe finalmente que cada servicio requiere múltiples etapas y que si alguna falla, el resto colapsará inevitablemente.",
    "Los problemas surgieron frecuentemente en zonas idénticas: licencias, conexión y ajuste de funciones. Inicialmente alteraba textos de configuración sin guardar copia y sin examinar la gramática, luego ignoraba por qué la aplicación no arrancaba. Con los años establecí un método que me ayudó hasta el fin: duplicar el documento base, analizar la modificación, volver a iniciar el proceso, comprobar el nivel y consultar los diarios. Dicho procedimiento supera a cualquier instrucción aislada, ya que funciona para cada máquina tipo Linux.",
    "Se aplica el saber directamente a la gestión de máquinas servidor: poner a funcionar y renovar el software, ordenar los discos duros, abrir usuarios con pocos derechos, mostrar únicamente los programas requeridos y guardar copias seguras que permitan volver atrás con los datos. Además entendí que escribir notas forma parte del oficio, ya que una modificación sin anotar se pierde y vuelve a ocurrir el fallo igual.",
    "Todavía debo reforzar el apartado de seguridad y automatización. Me propongo aprender a utilizar scripts personales para labores repetitivas, a ajustar mejor el firewall y a revisar los registros con mayor discernimiento. Asimismo, deseo ensayar con listas de control de acceso y con copias de seguridad automáticas, dado que en el proyecto casi todo se ejecutó manualmente. Con lo adquirido este semestre ya dispongo de una base para continuar por propia cuenta."]
};

/* --------------------------------------------------------- 6. CONCLUSIONES */
const CONCLUSIONES = {
  items: [
    "El portafolio demuestra un avance real: empecé instalando un sistema operativo en una máquina virtual y terminé administrando un servidor con DHCP, Samba y SSH funcionando en red.",
    "Los laboratorios de usuarios, grupos y permisos fueron los que más me enseñaron, porque obligan a comprobar con pruebas si el acceso funciona o no, y no solo a escribir comandos.",
    "Documentar las dificultades fue tan útil como registrar los resultados correctos, ya que la mayoría de los errores se repetían y la solución quedó anotada para la próxima vez.",
    "Administrar un servidor Linux exige orden: respaldar antes de cambiar, aplicar el mínimo privilegio, revisar el estado de los servicios y leer los registros antes de concluir que algo falla."
  ]
};
