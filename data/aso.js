// data/aso.js
// Módulo: Administración de Sistemas Operativos (2º ASIR)

export const questionsASO = {
    "Unidad de Trabajo 1.- Administración de servicios de directorio": {
        "Test 1": [
            {
                question: "Si queremos crear un subdominio en Active Directory. ¿Qué afirmación es correcta?",
                options: [
                    "No hay que hacer nada, se realiza al finalizar el proceso de instalación del Active Directory.",
                    "Hay que configurar el DNS del nuevo servidor para que encuentre el servidor principal del dominio.",
                    "Se crea el subdominio como dominio principal, al reiniciar el equipo, empezará la relación de confianza.",
                    "Sólo hace falta habilitar el Netbios para encontrar el dominio principal y proseguirá con la relación de confianza."
                ],
                correct: 1,
                explanation: "Active Directory utiliza DNS (y sus registros SRV) para localizar los controladores de dominio. El nuevo servidor necesita apuntar al DNS del dominio raíz para poder unirse como subdominio."
            },
            {
                question: "En GNU/Linux el servicio LDAP sustituye al resto de los servicios. ¿Verdadero o Falso?",
                options: [
                    "Verdadero",
                    "Falso"
                ],
                correct: 1,
                explanation: "LDAP centraliza la autenticación y la consulta de usuarios/recursos en un directorio, pero no reemplaza otros servicios de red como DNS, DHCP, web o archivos; simplemente se integra con ellos."
            },
            {
                question: "Los objetos son representaciones de los recursos de red. ¿Verdadero o Falso?",
                options: [
                    "Verdadero",
                    "Falso"
                ],
                correct: 0,
                explanation: "Cada elemento físico o lógico de la red (usuarios, grupos, equipos, impresoras, etc.) se representa dentro del servicio de directorio mediante un objeto con sus respectivos atributos."
            },
            {
                question: "¿Las carpetas son parte del directorio activo?",
                options: [
                    "Sí, dejan de controlarse a nivel local para que lo administre el directorio activo.",
                    "No, es parte del sistema operativo a nivel local.",
                    "Sí, porque el directorio activo controla todas las transacciones del sistema.",
                    "Ninguna respuesta es correcta."
                ],
                correct: 1,
                explanation: "Las carpetas residen y se gestionan en el sistema de archivos local del equipo (por ejemplo, NTFS). En Active Directory solo se puede publicar un puntero o acceso a una carpeta compartida para facilitar su búsqueda."
            },
            {
                question: "¿Qué software NO es válido para administrar un LDAP?",
                options: [
                    "phpldapadmin.",
                    "jxplorer.",
                    "konqueror.",
                    "Editor de texto."
                ],
                correct: 2,
                explanation: "phpLDAPadmin y JXplorer son clientes de administración LDAP, y un editor de texto sirve para crear archivos .ldif de configuración/importación. Konqueror es únicamente un navegador web y gestor de archivos de KDE."
            },
            {
                question: "¿Qué es un controlador de dominio?",
                options: [
                    "Es un conjunto de ordenadores interconectados entre sí formando una entidad común.",
                    "Es un servidor del tipo Windows Server en cualquiera de sus versiones.",
                    "Son los servidores del tipo Windows Server en cualquiera de sus versiones en la cual cada uno de los servidores tiene una función específica.",
                    "Es una entidad administrativa."
                ],
                correct: 3,
                explanation: "Según el criterio de evaluación de este test (pregunta corregida), el controlador de dominio se define como la entidad administrativa encargada de gestionar la seguridad, las políticas y la autenticación de los recursos dentro del dominio."
            },
            {
                question: "¿Qué hace el siguiente comando \"ldapsearch -x | grep 'mail:' | cut -f 2 > pp; echo $(cat pp | awk '{print $1\",\" }') > email\"?",
                options: [
                    "El comando cut está mal configurado.",
                    "El archivo email contendrá la lista de todos los e-mail, separados por comas \",\" y en una sola línea.",
                    "El archivo pp tendrá líneas de todos los correos electrónicos.",
                    "El comando awk no existe."
                ],
                correct: 0,
                explanation: "ldapsearch separa los campos con dos puntos y un espacio (mail: usuario@dominio.com). Al no indicar un delimitador (-d \":\" o -d \" \"), cut busca tabuladores por defecto y no divide la línea correctamente."
            },
            {
                question: "En un árbol de directorio, ¿qué es un dominio?",
                options: [
                    "Es un nombre cualificado en Internet que añadiremos como base al LDAP.",
                    "Es la estructura básica que permite agrupar todos los objetos que administrará en forma estructurada y jerárquica.",
                    "Es el alias que recibe todo sistema LDAP.",
                    "Se denomina a la base de datos de tipo jerárquica que gestiona cualquier LDAP."
                ],
                correct: 1,
                explanation: "El dominio es la unidad fundamental dentro del árbol de directorio que organiza y agrupa de manera jerárquica todos los objetos (usuarios, equipos, grupos) bajo una administración común."
            },
            {
                question: "¿Para qué podemos utilizar los filtros de búsqueda?",
                options: [
                    "Para gestionar el LDAP.",
                    "Para separar los usuarios del sistema del árbol del directorio.",
                    "Para buscar un objeto en el árbol de directorio.",
                    "Ninguna respuesta es correcta."
                ],
                correct: 2,
                explanation: "Los filtros LDAP permiten definir condiciones sobre los atributos para localizar objetos específicos dentro de la estructura jerárquica del directorio."
            },
            {
                question: "El comando \"dsquery\" lo utilizamos para:",
                options: [
                    "Consultar sobre elementos del Active Directory.",
                    "Consultar a través de un cuadro de diálogo sobre el Active Directory.",
                    "No existe el comando.",
                    "No necesita parámetros y nos muestra el árbol del directorio."
                ],
                correct: 0,
                explanation: "dsquery es una utilidad de consola en Windows Server diseñada para realizar búsquedas de objetos (usuarios, equipos, unidades organizativas, etc.) dentro de Active Directory."
            }
        ],
        "Test 2": [
            {
                question: "Debemos tener instalado el servicio DNS para que funcione adecuadamente el servidor Active Directory. ¿Verdadero o falso?",
                options: [
                    "Verdadero",
                    "Falso"
                ],
                correct: 0,
                explanation: "Active Directory depende por completo de DNS: los registros SRV permiten localizar los controladores de dominio y servicios como LDAP o Kerberos. Sin DNS el dominio no funciona correctamente."
            },
            {
                question: "¿Qué tipos de grupos tendremos en un Active Directory?",
                options: [
                    "Grupos locales del dominio, unidades organizativas y equipos del dominio.",
                    "Grupos universales.",
                    "Grupos locales del dominio, globales y universales.",
                    "Grupos globales y locales del dominio."
                ],
                correct: 2,
                explanation: "Los tres ámbitos de grupo de Active Directory son: locales de dominio, globales y universales. Las unidades organizativas (OU) y los equipos no son tipos de grupo."
            },
            {
                question: "Podemos crear un dominio LDAP con un nombre cualificado en Internet. ¿Verdadero o falso?",
                options: [
                    "Verdadero",
                    "Falso"
                ],
                correct: 0,
                explanation: "Se puede usar un nombre DNS cualificado (FQDN) como base del directorio, por ejemplo empresa.com traducido a dc=empresa,dc=com como naming context del LDAP."
            },
            {
                question: "Hemos instalado, en el servidor, un software que permite imprimir archivos PDF. Es posible administrar derechos y privilegios de acceso a dicho software a usuarios y/o grupos a través del LDAP. ¿Verdadero o falso?",
                options: [
                    "Verdadero",
                    "Falso"
                ],
                correct: 0,
                explanation: "Según el criterio oficial del test es Verdadero: el directorio puede emplearse para gestionar los derechos de acceso a recursos/servicios publicados para usuarios y grupos. Ojo: en la práctica LDAP centraliza identidad y permisos, pero la aplicación debe consultarlo; en el envío original se marcó «Falso» y la plataforma lo dio por incorrecto."
            },
            {
                question: "Debemos organizar, antes de proceder a la instalación, el árbol de directorio. Es decir, saber todos los usuarios, claves, máquinas, grupos, etc. que se unirán al árbol de directorio. ¿Verdadero o falso?",
                options: [
                    "Verdadero",
                    "Falso"
                ],
                correct: 1,
                explanation: "Falso. No hace falta tener inventariados todos los objetos antes de instalar: se diseña una estructura general y el árbol se amplía y modifica posteriormente creando usuarios, grupos, equipos y OU."
            },
            {
                question: "¿Qué entendemos por \"servicio de directorio\"?",
                options: [
                    "Es una aplicación o conjunto de aplicaciones que se comunica con un servidor llamado controlador de dominio.",
                    "Es una aplicación o conjunto de aplicaciones que almacena y organiza la información sobre los usuarios de una red de ordenadores.",
                    "Es una aplicación que se instala en cada uno de los ordenadores de la red para controlar la difusión y los recursos compartidos de cada ordenador.",
                    "Es una aplicación o conjunto de aplicaciones cliente/servidor que se instala en todos los equipos de la red con sistema operativo Windows."
                ],
                correct: 1,
                explanation: "El servicio de directorio es el conjunto de aplicaciones que almacena y organiza la información de los objetos de una red (usuarios, equipos, grupos, recursos) y permite consultarla y administrarla de forma centralizada."
            },
            {
                question: "La función de un controlador de dominios es:",
                options: [
                    "Gestionar las consultas de un dominio.",
                    "Dar servicio a las máquinas clientes.",
                    "Ceñirse a unas reglas de seguridad y autenticación comunes siendo una entidad administrativa unificada.",
                    "Ninguna respuesta es correcta."
                ],
                correct: 2,
                explanation: "El controlador de dominio actúa como entidad administrativa unificada que aplica unas reglas comunes de seguridad y autenticación a todos los recursos del dominio (en línea con la definición del Test 1)."
            },
            {
                question: "Cuando se procede a realizar la instalación de un controlador de dominio debemos indicar el dominio que va a gestionar. ¿Verdadero o Falso?",
                options: [
                    "Verdadero",
                    "Falso"
                ],
                correct: 0,
                explanation: "Verdadero. Al promover un servidor a controlador de dominio hay que indicar si crea un bosque/dominio nuevo o se añade a uno existente, es decir, qué dominio va a gestionar."
            },
            {
                question: "¿Un nombre de dominio debe estar cualificado por un registrador en Internet?",
                options: [
                    "Sí, todos los dominios deben ser cualificados.",
                    "No, pero el dominio no será \"visible\" por la red.",
                    "No, pero es conveniente que el nombre no sea registrable.",
                    "Ninguna de las otras respuestas es correcta."
                ],
                correct: 2,
                explanation: "No es obligatorio registrar el nombre en Internet; de hecho se recomienda usar un nombre no registrable (o un subdominio propio) para evitar conflictos con dominios DNS públicos."
            },
            {
                question: "En Windows Server en cualquiera de las últimas versiones, ¿qué pasos son correctos para agregar una máquina al dominio?",
                options: [
                    "Configurar el cliente DNS para que resuelva el nombre de dominio.",
                    "Cambiar la configuración de la máquina para agregarse al dominio.",
                    "Sólo se puede agregar manualmente desde el servidor.",
                    "Ninguna es correcta."
                ],
                correct: 0,
                explanation: "La respuesta oficial es la a: antes de unir un equipo hay que configurar el cliente DNS para que resuelva el nombre del dominio y pueda localizar los controladores. Aunque la b también es un paso del proceso, el test marca solo la a."
            }
        ],
        "Test 3": [
            {
                question: "Un dominio es:",
                options: [
                    "La estructura básica del árbol.",
                    "La otra denominación del árbol de directorio.",
                    "Igual que Unidad Organizativa.",
                    "Ninguna es correcta."
                ],
                correct: 0,
                explanation: "El dominio es la unidad básica del árbol de directorio que agrupa jerárquicamente los objetos bajo una administración común. No es sinónimo de todo el árbol ni equivale a una Unidad Organizativa (OU)."
            },
            {
                question: "LDAP es un acrónimo que significa \"Protocolo Ligero de Acceso a Directorios\" en castellano. ¿Qué significan cada una de las iniciales?",
                options: [
                    "Light Directory Acces Protocol.",
                    "Lightweight Directory Access Protocol.",
                    "Little Directory Action Protocol.",
                    "Life Dir Access Protocol."
                ],
                correct: 1,
                explanation: "LDAP = Lightweight Directory Access Protocol, la versión ligera del protocolo DAP del estándar X.500 para acceder a servicios de directorio."
            },
            {
                question: "¿Qué entendemos por esquema en un entorno LDAP?",
                options: [
                    "Un gráfico indicando la organización del LDAP.",
                    "Es un modelo de los datos que pueden almacenarse en LDAP.",
                    "Es un modelo transaccional entre varias bases de datos que se interrelacionan con el sistema base.",
                    "Es la base de datos del sistema que sirve de referencia o índice de todos los recursos, grupos y usuarios del sistema."
                ],
                correct: 1,
                explanation: "El esquema define las clases de objeto y los atributos permitidos (tipos, sintaxis y reglas), es decir, el modelo de datos que puede almacenarse en el directorio."
            },
            {
                question: "Para instalar el Active Directory en Windows, ¿qué pasos son los correctos?.",
                options: [
                    "Agregar la funcionalidad al servidor y seguidamente, promocionar el controlador de dominio mediante el comando dcpromo.",
                    "Instalarlo mediante el menú \"Administrador del servidor\".",
                    "Instalarlo mediante la opción \"añadir o quitar programas\".",
                    "Ninguna es correcta."
                ],
                correct: 0,
                explanation: "Según el criterio del test: se agrega la funcionalidad/rol al servidor y después se promociona a controlador de dominio con dcpromo. Nota: en versiones modernas de Windows Server dcpromo está en desuso y se usa el Administrador del servidor o PowerShell, pero el temario sigue el procedimiento clásico."
            },
            {
                question: "\"cn=admin,dc=sored,dc=local\", ¿qué te sugiere?",
                options: [
                    "Identificación del usuario \"admin\" del dominio sored.local.",
                    "Grupo admin del dominio sored.local.",
                    "Nada, falta la clave.",
                    "Administrar la base de datos de un LDAP."
                ],
                correct: 0,
                explanation: "Es un DN (Distinguished Name): cn=admin es el nombre común del objeto y dc=sored,dc=local forman el dominio sored.local. Identifica al usuario admin de ese dominio."
            },
            {
                question: "Un uso muy común de LDAP es:",
                options: [
                    "Controlar los accesos al sistema.",
                    "Gestión de usuarios y grupos.",
                    "Sustituir diversos servicios del sistema.",
                    "Actúa como CRM (servicio al cliente) del sistema."
                ],
                correct: 1,
                explanation: "El uso más extendido de LDAP es la gestión y consulta centralizada de usuarios y grupos (autenticación, directorio corporativo, etc.); no sustituye al resto de servicios de red."
            },
            {
                question: "¿Qué es \"nombre distinguido\"?",
                options: [
                    "Es el alias que se da al dominio.",
                    "Es un atributo por el que se identifica un objeto.",
                    "Es la identificación de una Unidad Organizativa.",
                    "Ninguna es correcta."
                ],
                correct: 1,
                explanation: "El nombre distinguido (DN) identifica de forma única a un objeto dentro del árbol LDAP, encadenando RDNs (cn, ou, dc...) desde el objeto hasta la raíz."
            },
            {
                question: "Cuando un cliente Windows se agrega al dominio, ¿qué NO se puede hacer en el equipo cliente?",
                options: [
                    "El usuario del dominio, por defecto, no puede administrar el equipo local.",
                    "Todos los usuarios del dominio pueden administrar el equipo local.",
                    "Sólo los usuarios locales y que estén integrados en el grupo administradores pueden administrar el equipo.",
                    "Ninguna es correcta."
                ],
                correct: 0,
                explanation: "La respuesta oficial es la a: al unir el equipo al dominio, un usuario del dominio corriente NO es administrador local por defecto (solo el grupo Domain Admins se añade al grupo Administradores local). Ojo con el enunciado, que pregunta «qué NO se puede hacer» y cuya opción correcta describe precisamente esa limitación. En el envío original se marcó otra opción y se puntuó como incorrecta."
            },
            {
                question: "La afirmación \"dpkg-reconfigure ldap-auth-config\" permite reconfigurar LDAP es ¿verdadera o falsa?",
                options: [
                    "Verdadero",
                    "Falso"
                ],
                correct: 0,
                explanation: "Verdadero. dpkg-reconfigure ldap-auth-config vuelve a ejecutar el asistente de configuración del paquete en Debian/Ubuntu para cambiar los parámetros LDAP. En el envío original se marcó «Falso» y la plataforma lo dio por incorrecto."
            },
            {
                question: "El administrador de un controlador de dominio Windows Server puede administrar remotamente cualquier equipo conectado a la red.",
                options: [
                    "Sí, si está dentro de la difusión.",
                    "Sí, si está integrado en el dominio.",
                    "Sí, si el cortafuegos se lo permite y está integrado en la base de datos del controlador de dominio.",
                    "No, porque el administrador no está dado de alta en el equipo local."
                ],
                correct: 2,
                explanation: "La respuesta oficial es la c: para administrar remotamente hace falta que el equipo esté integrado en el dominio (dado de alta en el DC) y que el cortafuegos permita el tráfico de administración (RPC/WMI, administración remota, etc.)."
            }
        ]
    },

    "Unidad de Trabajo 2.- Administración de procesos del sistema": {
        "Test 1": [
            {
                question: "¿En qué plano se encuentra la aplicación con la que está interactuando el usuario?",
                options: [
                    "En primer plano.",
                    "En segundo plano.",
                    "Indistintamente, en primer o en segundo plano.",
                    "Dependerá del número de aplicaciones abiertas en ese momento."
                ],
                correct: 0,
                explanation: "La aplicación con la que interactúa el usuario en ese instante está en PRIMER PLANO (foreground): tiene el foco y recibe la entrada de teclado/ratón. El resto de tareas quedan en segundo plano."
            },
            {
                question: "¿En qué modelo de estados se añade como novedad el estado terminado?",
                options: [
                    "En el modelo de 3 estados.",
                    "En el modelo de 5 estados.",
                    "En el modelo de 7 estados.",
                    "En el modelo de 9 estados."
                ],
                correct: 1,
                explanation: "El modelo de 5 estados añade, respecto al de 3 (listo, ejecutando, bloqueado), los estados «nuevo» y «terminado» (también llamado de salida o exit). El de 7 incorpora además la suspensión (listo/bloqueado suspendidos)."
            },
            {
                question: "¿Cuántos hilos pueden estar en ejecución en un sistema operativo multihilo?",
                options: [
                    "Sólo uno.",
                    "Más de uno.",
                    "Dependerá del espacio de memoria disponible.",
                    "Dependerá del tipo de microprocesador."
                ],
                correct: 0,
                explanation: "Según el criterio del test, en un instante dado solo hay UN hilo en ejecución por núcleo/procesador; los demás permanecen listos o bloqueados esperando a ser planificados. Ojo: en el envío original se marcó «Más de uno» y la plataforma lo puntuó como incorrecto, aunque un sistema multihilo pueda tener muchos hilos vivos."
            },
            {
                question: "¿Qué archivo está considerado el núcleo del sistema operativo Windows?",
                options: [
                    "Winlogon.exe.",
                    "Ntoskrnl.exe.",
                    "Winload.exe.",
                    "Kernel.exe."
                ],
                correct: 1,
                explanation: "Ntoskrnl.exe (NT Operating System Kernel) es la imagen del núcleo de Windows, cargada por Winload.exe durante el arranque. Winlogon.exe gestiona el inicio de sesión y Kernel.exe no es el núcleo de Windows NT."
            },
            {
                question: "¿En qué runlevel inicia típicamente un usuario?",
                options: [
                    "En el runlevel 1.",
                    "En el runlevel 3.",
                    "En el runlevel 5.",
                    "En el runlevel 6."
                ],
                correct: 2,
                explanation: "El runlevel 5 es el modo multiusuario con entorno gráfico, que es donde arranca típicamente un usuario de escritorio. El 3 es multiusuario solo en consola, el 1 es monousuario/mantenimiento y el 6 reinicia el equipo."
            },
            {
                question: "¿Si el proceso holamundo está en segundo plano y ejecutamos la orden bg holamundo, qué sucede?",
                options: [
                    "Que el proceso holamundo pasa a primer plano.",
                    "Que el proceso holamundo se mantiene en segundo plano.",
                    "Que el proceso holamundo pasa a primer plano y después a segundo plano.",
                    "Que se generará un fallo en la ejecución de la orden."
                ],
                correct: 1,
                explanation: "bg reanuda en SEGUNDO PLANO un trabajo que estaba detenido. Si el proceso ya se encontraba en segundo plano, la orden no cambia su estado y sigue ahí. Para traerlo al frente se utiliza fg."
            },
            {
                question: "¿Dónde se alojan los enlaces de los scripts que se ejecutarían al iniciarse el sistema con runlevel 2?",
                options: [
                    "En /etc/init.d.",
                    "En /etc/runlevels.",
                    "En /etc/rc2.d.",
                    "En /etc/inittab."
                ],
                correct: 2,
                explanation: "En SysVinit los enlaces simbólicos de cada nivel de ejecución se guardan en /etc/rcN.d (aquí /etc/rc2.d). /etc/init.d contiene los scripts originales y /etc/inittab define el runlevel por defecto."
            },
            {
                question: "¿Cómo se identificaría al proceso raíz?",
                options: [
                    "Con el PPID.",
                    "Con el PID.",
                    "Con el PID y el PPID.",
                    "El proceso raíz, al ser único, no necesita identificadores."
                ],
                correct: 1,
                explanation: "El proceso raíz (init o systemd, PID 1) se identifica por su PID. El PPID es el identificador del proceso PADRE, y el proceso raíz no tiene padre propio, por lo que no se usa para identificarlo. Ojo: en el envío original se marcó otra opción y la plataforma lo puntuó como incorrecto."
            },
            {
                question: "En un cambio de contexto del proceso P1 por el proceso P2 …",
                options: [
                    "El volcado de P1 se hace antes del de P2.",
                    "El volcado de P2 se hace antes del de P1.",
                    "El volcado de los procesos se hace a la vez.",
                    "El orden de volcado lo decide el propio usuario."
                ],
                correct: 0,
                explanation: "En un cambio de contexto primero se salva (volcado) el estado del proceso que abandona la CPU, P1, y después se restaura el contexto del que entra, P2."
            },
            {
                question: "¿Cuál de los siguientes algoritmos de planificación utiliza el cuanto?",
                options: [
                    "FCFS.",
                    "RR.",
                    "SJF.",
                    "SRT."
                ],
                correct: 1,
                explanation: "Round Robin (RR) asigna a cada proceso un cuanto de tiempo; al agotarse, el planificador pasa al siguiente de la cola circular. FCFS, SJF y SRT no emplean cuanto (SRT es la variante expulsiva de SJF)."
            }
        ],
        "Test 2": [
            {
                question: "¿Cómo se ejecuta, por regla general, un demonio?",
                options: [
                    "En primer plano.",
                    "En segundo plano.",
                    "Lo hace tanto en primer como en segundo plano.",
                    "Los demonios no pueden ejecutarse en ningún plano."
                ],
                correct: 1,
                explanation: "Un demonio (daemon) es un proceso de servicio que se ejecuta en SEGUNDO PLANO, sin terminal asociada ni interacción directa con el usuario; arranca con el sistema y permanece a la espera de peticiones."
            },
            {
                question: "¿Cuál de las siguientes operaciones NO podemos llevar a cabo a través del Monitor del sistema de GNU/Linux?",
                options: [
                    "Detener el proceso.",
                    "Matar el proceso.",
                    "Bloquear el proceso.",
                    "Cambiar la prioridad del proceso."
                ],
                correct: 2,
                explanation: "El Monitor del sistema permite detener/continuar, matar y cambiar la prioridad (nice) de un proceso, pero NO bloquearlo: el paso a bloqueado lo provoca el propio proceso al esperar un recurso o una operación de E/S."
            },
            {
                question: "¿Qué origina la ejecución de la orden sudo renice -2 2222?",
                options: [
                    "Asignar prioridad 2 al proceso con PID 2222.",
                    "Asignar prioridad -2 al proceso con PID 2222.",
                    "Para ejecutar esta orden no es necesario utilizar sudo.",
                    "Cambiar la prioridad del proceso de -2 a 2222."
                ],
                correct: 1,
                explanation: "renice modifica la prioridad de un proceso ya en marcha: se asigna el valor nice -2 (más prioridad) al PID 2222. Hace falta sudo/root porque solo el administrador puede reducir el valor nice, es decir, aumentar la prioridad."
            },
            {
                question: "¿Qué runlevel equivale a reiniciar?",
                options: [
                    "El runlevel 0.",
                    "El runlevel 6.",
                    "El runlevel 7.",
                    "No existe un runlevel para tal cometido."
                ],
                correct: 1,
                explanation: "El runlevel 6 reinicia el equipo; el 0 lo apaga, el 1 es monousuario/mantenimiento y el 5 el arranque gráfico habitual (visto en el Test 1)."
            },
            {
                question: "¿Puede un proceso terminado volver a ejecutarse?",
                options: [
                    "No, no es posible.",
                    "Sí, pero debe crearse de nuevo.",
                    "Sí, pero debe pasar antes al estado bloqueado.",
                    "No, porque pasa a memoria secundaria."
                ],
                correct: 0,
                explanation: "Según el criterio del test, un proceso en estado terminado NO puede volver a ejecutarse: ha finalizado y se libera su PCB. Para ejecutar de nuevo ese programa hay que crear un proceso NUEVO, que es justo lo que describe la opción b, pero la plataforma marca la a."
            },
            {
                question: "¿Cuántos Bloques de Control tiene un proceso con tres hilos?",
                options: [
                    "Uno que sirve para todos los hilos.",
                    "Dos: uno para el proceso y otro para los hilos.",
                    "Tres: uno para cada hilo.",
                    "Cuatro: uno para el proceso y otro por cada hilo."
                ],
                correct: 3,
                explanation: "Según el temario, el proceso tiene su PCB y cada hilo su propio bloque de control (TCB): con 3 hilos resultan 1 + 3 = 4 bloques de control."
            },
            {
                question: "¿Cómo se denomina al suceso que origina un error en la ejecución de un proceso?",
                options: [
                    "Excepción.",
                    "Interrupción.",
                    "Bloqueo.",
                    "Expropiación."
                ],
                correct: 0,
                explanation: "Una excepción es un suceso generado por un error o condición anómala DENTRO del proceso en ejecución (división por cero, fallo de página, instrucción inválida...). La interrupción, en cambio, la origina un dispositivo externo."
            },
            {
                question: "¿En cuántos estados puede estar a la vez un proceso?",
                options: [
                    "Como máximo en dos.",
                    "No hay límite.",
                    "Sólo puede estar en un estado a la vez.",
                    "Depende del número de hilos."
                ],
                correct: 2,
                explanation: "En el modelo de estados un proceso solo puede encontrarse en UN estado a la vez (nuevo, listo, ejecutando, bloqueado, terminado...); las transiciones entre ellos son excluyentes."
            },
            {
                question: "¿Qué origina la ejecución de la orden pstree en GNU/Linux?",
                options: [
                    "El listado de los procesos en forma de árbol.",
                    "El árbol de archivos del sistema.",
                    "Los procesos en ejecución y el plano en el que están.",
                    "Esta orden no existe en GNU/Linux."
                ],
                correct: 0,
                explanation: "pstree muestra la jerarquía de procesos en forma de árbol, con sus relaciones padre-hijo. El árbol de archivos lo muestra tree y el plano de ejecución no lo indica pstree."
            },
            {
                question: "¿Cuántos procesos son necesarios para hacer un cambio de contexto?",
                options: [
                    "Dos procesos.",
                    "Al menos dos procesos.",
                    "Menos de dos procesos.",
                    "El cambio de contexto se hace entre hilos, no entre procesos."
                ],
                correct: 0,
                explanation: "La respuesta oficial es «Dos procesos»: el cambio de contexto se produce entre el que sale de la CPU y el que entra (P1 → P2, como en el Test 1). Ojo: en el envío original se marcó «Al menos dos procesos» y la plataforma lo puntuó como incorrecto, aunque conceptualmente sea razonable."
            }
        ],
        "Test 3": [
            {
                question: "¿Cuál de los siguientes NO es un tipo de proceso?",
                options: [
                    "Independiente.",
                    "Cooperativo.",
                    "Coexistente.",
                    "Competitivo."
                ],
                correct: 2,
                explanation: "Según la clasificación por su relación con otros procesos, los tipos son independiente, cooperativo y competitivo. «Coexistente» no figura como tipo de proceso."
            },
            {
                question: "¿Qué significa que un algoritmo sigue política expropiativa?",
                options: [
                    "Que los procesos pueden eliminarse en cualquier momento.",
                    "Que puede retirarse el acceso a un recurso en cualquier momento.",
                    "Que el intercambio de procesos entre colas no es restringido.",
                    "Que se puede limitar el espacio en memoria de un proceso."
                ],
                correct: 1,
                explanation: "Una política expropiativa (preemptive) permite al planificador retirar a un proceso el acceso a la CPU o a un recurso en cualquier instante, sin esperar a que lo libere voluntariamente, para cedérselo a otro proceso."
            },
            {
                question: "¿Qué planificador gestiona los procesos que pasarán a estado ejecución?",
                options: [
                    "El planificador de largo plazo.",
                    "El planificador de medio plazo.",
                    "El planificador de corto plazo.",
                    "No existe tal planificador."
                ],
                correct: 2,
                explanation: "El planificador de corto plazo (CPU scheduler / dispatcher) elige qué proceso de la cola de listos pasa a ejecución. El de largo plazo controla la admisión de nuevos procesos y el de medio plazo gestiona la suspensión e intercambio con memoria secundaria."
            },
            {
                question: "¿Qué orden utilizaríamos en Windows para terminar el proceso con PID 1234?",
                options: [
                    "taskkill 1234.",
                    "kill sigterm 1234.",
                    "taskkill /pid 1234.",
                    "sudo kill sigterm 1234."
                ],
                correct: 2,
                explanation: "En Windows se utiliza taskkill con el modificador /pid: taskkill /pid 1234 (opcionalmente /f para forzar). kill y SIGTERM son propios de GNU/Linux y sudo no es una orden de Windows."
            },
            {
                question: "¿Cuál de los siguientes algoritmos es expropiativo?",
                options: [
                    "FCFS.",
                    "RR.",
                    "SJF.",
                    "SRT."
                ],
                correct: 3,
                explanation: "SRT (Shortest Remaining Time First) es la variante expropiativa de SJF: si llega un proceso con menor tiempo restante, se retira la CPU al que está ejecutando. Nota: RR también se considera expropiativo en muchos temarios por el cuanto (como vimos en el Test 1), pero este test marca SRT como respuesta."
            },
            {
                question: "¿Qué es un proceso?",
                options: [
                    "Un fragmento de programa en ejecución.",
                    "Un método para gestionar el sistema operativo.",
                    "La forma en que se maneja un recurso.",
                    "El mecanismo de planificación de la memoria."
                ],
                correct: 0,
                explanation: "Un proceso es un programa (o parte de él) en ejecución, con su propio espacio de direcciones, contador de programa, pila, registros y bloque de control (PCB). No es un mecanismo de gestión ni un planificador de memoria."
            },
            {
                question: "¿Cuál de los siguientes procesos suele originarse por fallos en la programación?",
                options: [
                    "Proceso zombie.",
                    "Proceso huérfano.",
                    "Proceso retrasado.",
                    "Este tipo de situación nunca puede darse."
                ],
                correct: 0,
                explanation: "Un proceso zombie ya ha terminado pero conserva su entrada en la tabla de procesos porque su padre no ha recogido el estado con wait(). Suele deberse a un descuido de programación en el padre, que no libera a sus hijos."
            },
            {
                question: "¿Cómo se llama al proceso que finaliza más tarde que su proceso padre?",
                options: [
                    "Proceso zombie.",
                    "Proceso huérfano.",
                    "Proceso retrasado.",
                    "Este tipo de situación nunca puede darse."
                ],
                correct: 1,
                explanation: "Un proceso huérfano es aquel cuyo padre termina antes que él; el sistema lo adopta (init/systemd, PID 1), que se encarga de recoger su estado. No debe confundirse con el zombie, que sí ha terminado pero no ha sido recogido."
            },
            {
                question: "Cuando un proceso pasa al estado de suspendido…",
                options: [
                    "Se mantiene en memoria principal.",
                    "Se vuelca a la memoria caché.",
                    "Se vuelca a la memoria secundaria.",
                    "su ubicación en memoria depende del resto de procesos."
                ],
                correct: 2,
                explanation: "En el modelo de 7 estados, suspender un proceso implica sacarlo de memoria principal y volcarlo a memoria secundaria (swap / área de intercambio), liberando RAM. Volverá con una operación de reanudación (resume)."
            },
            {
                question: "¿Qué combinación de teclas abre directamente en Windows la herramienta de administración de tareas?",
                options: [
                    "Ctrl+Alt+Supr.",
                    "Ctrl+Shift+Supr.",
                    "Ctrl+Mays+Esc.",
                    "Ctrl+Alt+Intro."
                ],
                correct: 2,
                explanation: "Ctrl+Mays+Esc (Ctrl+Shift+Esc) abre DIRECTAMENTE el Administrador de tareas. Ctrl+Alt+Supr muestra primero la pantalla de seguridad y requiere elegir la opción; las otras dos combinaciones no son válidas."
            }
        ]
    }
};
