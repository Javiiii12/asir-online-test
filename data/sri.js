// data/sri.js
// Módulo: Servicios de Red e Internet (2º ASIR)
// Nota: la Unidad de Trabajo 1 está pendiente de que el profesor habilite sus tests.

export const questionsSRI = {
    "Unidad de Trabajo 2.- Servicios de nombres de dominio": {
        "Test 1": [
            {
                question: "El comando de Linux que se puede usar en modo interactivo para enviar consultas DNS a servidores DNS es _______.",
                options: [
                    "nslookup",
                    "dig",
                    "host",
                    "ping"
                ],
                correct: 0,
                explanation: "nslookup abre una consola interactiva al ejecutarse sin argumentos, lo que permite lanzar varias consultas seguidas y cambiar el servidor DNS sobre la marcha. dig y host están pensados para consultas directas de una sola línea."
            },
            {
                question: "Si el nombre DNS de un equipo es \"dominio.pc.net\", el hostname de ese nombre es:",
                options: [
                    "\"dominio.pc\".",
                    "\"dominio\".",
                    "\"pc.net\".",
                    "\"net\"."
                ],
                correct: 1,
                explanation: "En un FQDN, la etiqueta situada más a la izquierda (antes del primer punto) identifica al equipo concreto (hostname); el resto, pc.net, es el dominio al que pertenece. Aquí el hostname es «dominio»."
            },
            {
                question: "En el módulo bind de la herramienta webmin, cuando estamos editando registros de zona, no se pueden usar nombres relativos para los equipos. ¿Verdadero o Falso?",
                options: [
                    "Verdadero",
                    "Falso"
                ],
                correct: 1,
                explanation: "Falso. Webmin admite nombres relativos (por ejemplo servidor1) y les añade automáticamente el nombre de la zona al guardar. Solo se exige el punto final (.) cuando se escribe un nombre completo o absoluto (FQDN)."
            },
            {
                question: "En un cliente DNS, el resolutor de nombres consulta primero:",
                options: [
                    "Al primer servidor DNS.",
                    "El archivo local host.",
                    "Al primer servidor DNS primario.",
                    "La caché DNS."
                ],
                correct: 3,
                explanation: "El orden habitual de resolución en un cliente es: caché DNS local en memoria → fichero local hosts → servidor DNS configurado. Por eso se consulta primero la caché."
            },
            {
                question: "Un servidor DNS reenviador es:",
                options: [
                    "Cualquiera de los 13 servidores raíz al que los servidores DNS solicitan en primer lugar la resolución de nombres DNS de Internet.",
                    "Un servidor DNS que delega la administración de los nombres de un subdominio a otro servidor DNS.",
                    "Un servidor DNS primario que redirige una consulta de un nombre externo al dominio hacia otro servidor DNS.",
                    "Un servidor dns que ha sido designado por otros servidores DNS para que se resuelvan nombres fuera del dominio en el que se encuentran."
                ],
                correct: 3,
                explanation: "Un reenviador (forwarder) es un servidor DNS externo o superior al que otros servidores locales delegan las peticiones de nombres que no pertenecen a sus propias zonas ni están en su caché."
            },
            {
                question: "Una resolución que obtiene un nombre DNS de un equipo a partir de su dirección IP se dice que es una resolución _______.",
                options: [
                    "Inversa",
                    "Directa",
                    "Recursiva",
                    "Iterativa"
                ],
                correct: 0,
                explanation: "La resolución inversa traduce IP → nombre mediante registros PTR en las zonas in-addr.arpa o ip6.arpa. La directiva opuesta (nombre → IP) usa registros A o AAAA."
            },
            {
                question: "Para declarar que un servidor DNS bind se va a utilizar como servidor DNS reenviador únicamente el servidor con dirección IP 195.235.113.3 hay que escribir en el archivo de configuración global del servicio la directiva:",
                options: [
                    "forwarders {195.235.113.3 };",
                    "forward {195.235.113.3};",
                    "forward 195.235.113.3;",
                    "forwarders {195.235.113.3; };"
                ],
                correct: 3,
                explanation: "La sintaxis de BIND (named.conf.options) exige la directiva en plural (forwarders) y un punto y coma (;) tanto al final de cada IP dentro de las llaves como tras el cierre del bloque: forwarders { 195.235.113.3; };."
            },
            {
                question: "¿Cuál de los siguientes no es un tipo de registro de recursos?",
                options: [
                    "TXT.",
                    "AAAA.",
                    "ALIAS.",
                    "SOA."
                ],
                correct: 2,
                explanation: "TXT, AAAA y SOA son tipos de registro de recursos oficiales definidos en las RFC del estándar DNS. Los alias se declaran con registros CNAME; ALIAS es una funcionalidad propia de algunos proveedores DNS en la nube, no un registro estándar."
            },
            {
                question: "En el módulo de configuración bind de la herramienta gráfica webmin se puede establecer que se creen automáticamente los registros PTR de resolución inversa cuando se están añadiendo registros tipo A. ¿Verdadero o Falso?",
                options: [
                    "Verdadero",
                    "Falso"
                ],
                correct: 0,
                explanation: "Verdadero. Al dar de alta un registro A, el módulo BIND de Webmin ofrece una casilla para crear o actualizar automáticamente el PTR correspondiente en la zona inversa, siempre que dicha zona esté creada previamente."
            },
            {
                question: "Un servidor DNS que tiene una copia de la zona y en el que no se puede editar la zona es un servidor:",
                options: [
                    "Caché.",
                    "Secundario.",
                    "Primario.",
                    "Reenviador."
                ],
                correct: 1,
                explanation: "El servidor secundario (o esclavo) obtiene una copia de solo lectura de los datos de la zona desde el primario mediante una transferencia de zona (AXFR/IXFR), por lo que no permite modificar los registros directamente en él."
            }
        ],
        "Test 2": [
            {
                question: "Si hemos registrado un dominio, tenemos el servidor DNS para ese dominio en nuestra red y nuestro router tiene una IP dinámica, debemos contratar en alguna compañía de Internet un servicio que se llama:",
                options: [
                    "DynDNS.",
                    "DDNS.",
                    "NO-IP.",
                    "Dyn-DNS."
                ],
                correct: 1,
                explanation: "DDNS (Dynamic DNS o DNS dinámico) es el servicio genérico que actualiza automáticamente la IP pública dinámica asociada a un nombre de dominio. DynDNS y No-IP son proveedores comerciales concretos que lo ofrecen, no el nombre del servicio."
            },
            {
                question: "Un dominio de primer nivel de tipo ccTLD:",
                options: [
                    "Integra dominios que pertenecen a un país.",
                    "Tiene un nombre formado por dos o más letras.",
                    "Integra dominios que ofrecen sus servicios en un determinado idioma.",
                    "Integra dominios con objetivos comerciales."
                ],
                correct: 0,
                explanation: "ccTLD (country code Top-Level Domain) son los dominios de nivel superior geográficos asociados a un país o territorio (.es, .fr, .de), formados por exactamente DOS letras según ISO 3166-1. La b dice «dos o más», por eso no es la definición correcta."
            },
            {
                question: "A un nombre DNS de un equipo que representa el nombre completo del equipo dentro del espacio de nombres de dominio, se le conoce con las siglas _______.",
                options: [
                    "FQDN",
                    "FQDNs",
                    "DNS",
                    "DDNS"
                ],
                correct: 0,
                explanation: "FQDN (Fully Qualified Domain Name) es la ruta completa de un equipo en la jerarquía DNS: hostname más todos los dominios superiores hasta la raíz (por ejemplo pc1.aula.org.). Nota: en el cuestionario original era respuesta corta; aquí se ofrece como opción múltiple."
            },
            {
                question: "Para especificar en la zona DNS \"aula.org\" que el ordenador \"info\" es un servidor de correo, hay que añadir en la zona el registro:",
                options: [
                    "\"info IN MX 0 aula.org.\"",
                    "\"aula.org . IN MX 0 info.aula.org.\"",
                    "\"info.aula.org. IN MX 0 1 aula.org.\"",
                    "\" info.aula.org IN MX 0 1 aula.org.\""
                ],
                correct: 1,
                explanation: "Un MX sigue <dominio_destino> IN MX <prioridad> <servidor_correo>. La sintaxis real es aula.org. IN MX 0 info.aula.org. (la opción b de la plataforma incluye un espacio tipográfico antes del primer punto). La a invierte origen y destino; c y d añaden dos prioridades (0 1) y están mal formadas."
            },
            {
                question: "En Linux Debian/Ubuntu, el archivo de configuración del servicio bind llamado named.conf incluye el contenido de varios archivos. De esos archivos, el dedicado a que un administrador declare nuevas zonas para el servidor se llama:",
                options: [
                    "named.conf.local.",
                    "named.conf.options.",
                    "named.conf.default.",
                    "named.conf.zones."
                ],
                correct: 0,
                explanation: "En Debian/Ubuntu (/etc/bind/) named.conf se reparte en named.conf.options (parámetros globales), named.conf.default-zones (zonas predeterminadas como localhost y raíz) y named.conf.local, reservado para que el administrador defina sus propias zonas directas e inversas."
            },
            {
                question: "En un proceso de resolución iterativa, un servidor DNS envía una consulta a uno de los servidores raíz y este le devuelve información sobre los servidores TLD que deben resolver la consulta a continuación. ¿Verdadero o Falso?",
                options: [
                    "Verdadero",
                    "Falso"
                ],
                correct: 0,
                explanation: "Verdadero. En una consulta iterativa el servidor consultado no realiza la búsqueda completa, sino que devuelve la mejor referencia de la que dispone: un servidor raíz responde con las direcciones de los servidores TLD para que el resolver local siga preguntando paso a paso."
            },
            {
                question: "En Internet, todas las resoluciones inversas de cualquier tipo de dirección IP se resuelven dado el dominio \"in-addr.arpa.\". ¿Verdadero o Falso?",
                options: [
                    "Verdadero",
                    "Falso"
                ],
                correct: 1,
                explanation: "Falso. in-addr.arpa. se emplea exclusivamente para la resolución inversa de direcciones IPv4; para IPv6 existe un espacio de nombres distinto: ip6.arpa."
            },
            {
                question: "En el módulo bind de la herramienta webmin, el nombre que se usa para indicar una zona que se encarga de resolver nombres es:",
                options: [
                    "Reenvío.",
                    "Directa.",
                    "Inversa.",
                    "Resolución directa."
                ],
                correct: 0,
                explanation: "En la traducción al español de Webmin (Servidor DNS BIND → Crear zona maestra), «Forward (Names to Addresses)» aparece literalmente como Reenvío (Nombres a Direcciones), frente a Inversa (Direcciones a Nombres). Conceptualmente es la zona directa, pero la interfaz la denomina Reenvío."
            },
            {
                question: "Para especificar en la zona DNS \"aula,org\" que se resuelva el nombre del equipo \"pc1\" perteneciente a la zona con la dirección IP 192.168.7.2, hay que añadir el registro:",
                options: [
                    "\"pc1.aula.org IN A 192.168.7.2\"",
                    "\"pc1 IN A 192.168.7.2\"",
                    "\"pc1. IN A 192.168.7.2\"",
                    "\"pc1.aula.org. IN A 192.168.7.2.\""
                ],
                correct: 1,
                explanation: "Al escribir un nombre relativo sin punto final (pc1), BIND le añade automáticamente el origen de la zona (aula.org.), formando pc1.aula.org. La a duplicaría el dominio por faltarle el punto final, la c trataría pc1. como dominio de primer nivel y la d tiene un punto indebido tras la IPv4. Nota: el enunciado de la plataforma dice «aula,org» por errata."
            },
            {
                question: "Para obtener los servidores NS del dominio ejemplo.com hay que ejecutar:",
                options: [
                    "dig ejemplo.com NS",
                    "dig ns ejemplo.com",
                    "dig ejemplo.com ns",
                    "dig ejemplo.com"
                ],
                correct: 0,
                explanation: "La sintaxis de dig es dig <nombre_dominio> <TIPO_REGISTRO>: primero el dominio y después el tipo de registro, por convención en mayúsculas (NS). En la práctica dig no distingue mayúsculas en el tipo, pero «dig ejemplo.com NS» es la forma canónica."
            }
        ],
        "Test 3": [
            {
                question: "En la declaración de una zona de resolución inversa para direcciones IP pertenecientes a la dirección de red 170.16.0.0/16 el nombre de la zona será:",
                options: [
                    "170.16.0.in-addr.arpa.",
                    "0.0.16.170.in-addr.arpa.",
                    "0.16.170.in-addr.arpa.",
                    "16.170.in-addr.arpa."
                ],
                correct: 3,
                explanation: "Con /16 los dos primeros octetos (170.16) son la parte de red. Para la zona inversa se invierte el orden de esos octetos y se añade el sufijo in-addr.arpa.: 16.170.in-addr.arpa.. Las opciones con más octetos corresponderían a máscaras /24 o /32."
            },
            {
                question: "El servicio DNS se comunica con los clientes DNS usando el puerto:",
                options: [
                    "UDP 53.",
                    "TCP 67.",
                    "UDP 67.",
                    "TCP 25."
                ],
                correct: 0,
                explanation: "Las consultas habituales cliente → servidor DNS usan UDP 53 por su rapidez y baja sobrecarga; TCP 53 se reserva para transferencias de zona y respuestas que superan el tamaño estándar. El puerto 67 es DHCP y el 25 es SMTP."
            },
            {
                question: "En los sistemas Linux se establecen los servidores DNS utilizados por un equipo para que se encarguen de la resolución de los nombres en el archivo /etc/resolv.conf. ¿Verdadero o Falso?",
                options: [
                    "Verdadero",
                    "Falso"
                ],
                correct: 0,
                explanation: "Verdadero. /etc/resolv.conf contiene las directivas nameserver seguidas de las IPs de los servidores DNS que el resolutor del sistema consultará para traducir nombres de dominio."
            },
            {
                question: "Cuando tenemos en nuestra red un servidor DNS que tienen activado DDNS, la actualización de la zona cuando un equipo de la red recibe por DHCP una nueva IP es solicitada por:",
                options: [
                    "El servidor DNS.",
                    "El cliente DHCP.",
                    "El servidor DHCP.",
                    "El cliente DNS del equipo que recibió la IP."
                ],
                correct: 3,
                explanation: "En el esquema estándar de DNS dinámico (DDNS), es el servicio cliente DNS del propio equipo que recibió la IP quien solicita directamente al servidor DNS la actualización de su registro A/AAAA. Pregunta corregida: ni el servidor DHCP ni el servidor DNS piden el cambio."
            },
            {
                question: "En un archivo de zona, para indicar que la zona es secundaria, se utiliza la directiva:",
                options: [
                    "type slave.",
                    "type master.",
                    "type secondary.",
                    "type hint."
                ],
                correct: 0,
                explanation: "En BIND (named.conf.local) se declara type slave; para una zona secundaria, frente a type master; para la primaria y type hint; para las zonas raíz. «type secondary» no existe como directiva."
            },
            {
                question: "El tipo de registro de recursos de una zona que sirve para declarar que un equipo es servidor DNS en la zona se llama _______.",
                options: [
                    "NS",
                    "MX",
                    "A",
                    "SOA"
                ],
                correct: 0,
                explanation: "El registro NS (Name Server) especifica qué servidores de nombres tienen autoridad para gestionar y responder consultas sobre una zona. Nota: en el cuestionario original era respuesta corta; aquí se ofrece como opción múltiple."
            },
            {
                question: "Una zona secundaria sólo la podemos editar en el servidor secundario cuando está apagado o detenido el servidor primario. ¿Verdadero o Falso?",
                options: [
                    "Verdadero",
                    "Falso"
                ],
                correct: 1,
                explanation: "Falso. Una zona secundaria es SIEMPRE de solo lectura en el secundario: nunca puede editarse directamente en él, esté el primario encendido, apagado o detenido. Sus datos se actualizan exclusivamente mediante transferencias de zona desde el primario. Pregunta corregida."
            },
            {
                question: "Para detener el servicio DNS bind en sistemas Linux Debian/Ubuntu, debes ejecutar el comando _______.",
                options: [
                    "systemctl stop bind9",
                    "service bind9 stop",
                    "systemctl stop named",
                    "service dns stop"
                ],
                correct: 0,
                explanation: "La respuesta esperada es systemctl stop bind9 (systemd, Debian/Ubuntu modernos); en temarios previos a systemd también se admite /etc/init.d/bind9 stop. Ojo: «service bind9 stop» NO fue dado por válido en Moodle porque el corrector de respuesta corta compara cadenas literalmente. Pregunta corregida."
            },
            {
                question: "Una transferencia de zona entre un servidor primario y otro secundario DNS se produce:",
                options: [
                    "Cuando lo solicita el secundario.",
                    "Cada vez que en el secundario se edita la zona.",
                    "Siempre que lo solicite el primario.",
                    "Cuando se hace alguna modificación en la zona."
                ],
                correct: 0,
                explanation: "La transferencia de zona la inicia y solicita siempre el servidor secundario: periódicamente al vencer el temporizador Refresh del registro SOA o tras recibir un aviso NOTIFY del primario. No la provoca una edición en el secundario (es de solo lectura) ni una orden directa del primario."
            },
            {
                question: "Un registro CNAME contiene en propietario:",
                options: [
                    "El nombre del dominio.",
                    "El nombre real de un equipo.",
                    "El nombre alias de un equipo.",
                    "El nombre de la zona."
                ],
                correct: 2,
                explanation: "La sintaxis es alias IN CNAME nombre_real: el campo propietario (a la izquierda) contiene siempre el alias que apunta al nombre canónico o real del equipo."
            }
        ]
    },

    "Unidad de Trabajo 3.- Instalación y configuración del servicio HTTP": {
        "Test 1": [
            {
                question: "El comando de Linux incluido en la distribución de Apache que sirve para activar un módulo apache es _______.",
                options: [
                    "a2enmod",
                    "a2dismod",
                    "a2ensite",
                    "apache2ctl"
                ],
                correct: 0,
                explanation: "a2enmod (Apache2 Enable Module) habilita un módulo en Debian/Ubuntu creando el enlace simbólico desde /etc/apache2/mods-available/ hacia /etc/apache2/mods-enabled/. Su opuesto es a2dismod, a2ensite hace lo propio con los sitios y apache2ctl gestiona el servicio. Nota: en el cuestionario original era respuesta corta; aquí se ofrece como opción múltiple."
            },
            {
                question: "Escribe en mayúsculas el nombre del método de petición HTTP que se utiliza cuando el navegador solicita una página web al tener rellenado un formulario y pulsar un botón ENVIAR: _______.",
                options: [
                    "POST",
                    "GET",
                    "PUT",
                    "HEAD"
                ],
                correct: 0,
                explanation: "POST envía los datos del formulario dentro del CUERPO de la petición; GET los adjuntaría a la URL. Ojo: el corrector de Moodle compara cadenas literalmente y pide el método en MAYÚSCULAS, así que «post» en minúsculas no se daría por válido. Nota: era respuesta corta; aquí se ofrece como opción múltiple."
            },
            {
                question: "Para iniciar el servidor Apache en Linux Debian/Ubuntu podemos ejecutar el comando \"sudo /etc/init.d apache2 start\". ¿Verdadero o Falso?",
                options: [
                    "Verdadero",
                    "Falso"
                ],
                correct: 1,
                explanation: "Falso. Falta una barra (/) entre init.d y apache2: el comando correcto es sudo /etc/init.d/apache2 start. En sistemas con systemd se usa sudo systemctl start apache2."
            },
            {
                question: "Los servidores virtuales basados en direcciones IP permiten que el servidor Apache pueda utilizar una misma dirección IP para escuchar las peticiones sobre varios servidores virtuales. ¿Verdadero o Falso?",
                options: [
                    "Verdadero",
                    "Falso"
                ],
                correct: 1,
                explanation: "Falso. Compartir UNA misma IP entre varios sitios es propio de los servidores virtuales basados en NOMBRE (cabecera Host). Los basados en IP requieren una dirección IP distinta para cada servidor virtual."
            },
            {
                question: "Para que el servidor Apache establezca las directivas del archivo /etc/apache2/ports.conf es necesario que haya una directiva include para ese archivo dentro del /etc/apache2/apache2.conf. ¿Verdadero o Falso?",
                options: [
                    "Verdadero",
                    "Falso"
                ],
                correct: 0,
                explanation: "Verdadero. apache2.conf es el archivo principal de configuración y debe incluir ports.conf mediante una directiva Include para que Apache cargue los puertos de escucha definidos en él."
            },
            {
                question: "En la URL http://http.pc.ejemplo.com/index.html, el nombre del equipo servidor es pc.ejemplo.com. ¿Verdadero o Falso?",
                options: [
                    "Verdadero",
                    "Falso"
                ],
                correct: 1,
                explanation: "Falso. El FQDN completo del servidor es http.pc.ejemplo.com: «http» es el hostname del equipo y «pc.ejemplo.com» es el dominio. Decir que el nombre del equipo es pc.ejemplo.com confunde dominio con host."
            },
            {
                question: "No se pueden crear servidores virtuales en Apache si no hay establecida una directiva NameVirtualHost indicando direcciones IP y puerto de escucha para los servidores virtuales. ¿Verdadero o Falso?",
                options: [
                    "Verdadero",
                    "Falso"
                ],
                correct: 0,
                explanation: "Verdadero SEGÚN EL CRITERIO CORREGIDO de este test, basado en el temario clásico de Apache 2.2, donde era obligatorio declarar NameVirtualHost *:80 antes de definir bloques <VirtualHost> basados en nombre. En Apache 2.4 la directiva está obsoleta y ya no hace falta. Ojo: en la captura la opción «Falso» aparece marcada como incorrecta."
            },
            {
                question: "El número de fichas o pestañas que hay en la ventana principal de configuración del servidor Apache es _______.",
                options: [
                    "3",
                    "4",
                    "5",
                    "6"
                ],
                correct: 0,
                explanation: "En el módulo Apache de Webmin —la herramienta gráfica utilizada en el resto del temario— la ventana principal muestra 3 pestañas: Servidores virtuales existentes, Crear servidor virtual y Configuración global. Ojo: introducir «4» se evaluó como incorrecto en Moodle. Nota: era una pregunta de respuesta corta/numérica; aquí se ofrece como opción múltiple."
            },
            {
                question: "Señala cuáles de los siguientes navegadores web tienen distribución para sistemas Linux:",
                options: [
                    "Safari.",
                    "Explorer.",
                    "Firefox.",
                    "Opera.",
                    "Konqueror.",
                    "Chrome."
                ],
                correct: [2, 3, 4, 5],
                explanation: "Firefox, Opera, Konqueror (el navegador integrado de KDE) y Chrome tienen versión nativa para GNU/Linux. Safari es exclusivo de los sistemas de Apple e Internet Explorer de Windows. Hay que marcar las cuatro."
            },
            {
                question: "Los códigos de respuestas HTTP que indican un error de servidor comienzan por el número _______.",
                options: [
                    "5",
                    "4",
                    "3",
                    "2"
                ],
                correct: 0,
                explanation: "La serie 5xx (500 Internal Server Error, 503 Service Unavailable...) señala errores producidos EN el servidor. La serie 4xx son errores del cliente (404 Not Found), 3xx redirecciones, 2xx éxito y 1xx mensajes informativos. Nota: era respuesta corta; aquí se ofrece como opción múltiple."
            }
        ],
        "Test 2": [
            {
                question: "Señala cuáles de los siguientes datos forman parte de la línea de respuesta de un mensaje de respuesta HTTP.",
                options: [
                    "Método de la respuesta.",
                    "Cabecera de la respuesta.",
                    "Descripción de la respuesta.",
                    "Cuerpo de la respuesta.",
                    "Código de la respuesta.",
                    "Versión del protocolo."
                ],
                correct: [2, 4, 5],
                explanation: "La línea de estado (status line) sigue el formato «Versión Código Descripción», por ejemplo HTTP/1.1 200 OK: versión del protocolo, código de estado y frase descriptiva. El método pertenece a la línea de PETICIÓN; las cabeceras y el cuerpo van en bloques posteriores. Hay que marcar c, e y f."
            },
            {
                question: "Indica cuáles de los siguientes archivos se tienen que enviar a una Autoridad de Certificación para que nos emita un Certificado Digital.",
                options: [
                    "De clave privada.",
                    "De conexión SSL.",
                    "De autofirma.",
                    "De petición de firma.",
                    "De clave pública.",
                    "De cifrado."
                ],
                correct: [3],
                explanation: "Pregunta corregida: aunque es de casillas, la ÚNICA respuesta válida es «De petición de firma» (CSR, Certificate Signing Request), que ya incorpora internamente la clave pública junto con los datos identificativos del servidor; por eso no se adjunta un archivo de clave pública aparte (la plataforma la marca como incorrecta). La clave privada NUNCA se envía a la CA."
            },
            {
                question: "Por defecto un servidor HTTPS escucha en el puerto:",
                options: [
                    "8080.",
                    "63.",
                    "80.",
                    "443."
                ],
                correct: 3,
                explanation: "El puerto estándar para HTTPS (HTTP sobre TLS/SSL) es el 443; el 80 es HTTP sin cifrar, el 8080 se usa como alternativa de desarrollo/proxy y el 63 no es un puerto web."
            },
            {
                question: "Podemos saber los módulos Apache que están activados mediante el contenido de la carpeta:",
                options: [
                    "/usr/lib/apache2/mods.",
                    "/etc/apache2/mods-enabled.",
                    "/usr/lib/apache2/activated-mods.",
                    "/etc/apache2/mods-available."
                ],
                correct: 1,
                explanation: "En Debian/Ubuntu, /etc/apache2/mods-enabled contiene los enlaces simbólicos de los módulos ACTIVOS, mientras que /etc/apache2/mods-available guarda todos los disponibles. Son precisamente los enlaces que crea a2enmod y retira a2dismod (Test 1)."
            },
            {
                question: "Hay mensajes de petición HTTP que incluyen información en el cuerpo del mensaje y otros que no. ¿Verdadero o Falso?",
                options: [
                    "Verdadero",
                    "Falso"
                ],
                correct: 0,
                explanation: "Verdadero. GET y HEAD envían los parámetros en la propia URL y no llevan cuerpo; POST y PUT sí transportan datos en el cuerpo de la petición."
            },
            {
                question: "¿Cuál de los siguientes no es un método de petición HTTP?",
                options: [
                    "INFO.",
                    "HEAD.",
                    "POST.",
                    "GET."
                ],
                correct: 0,
                explanation: "GET, POST y HEAD son métodos estándar definidos en el protocolo HTTP. INFO no existe; para obtener información del servidor/recurso se usan OPTIONS, TRACE o HEAD."
            },
            {
                question: "En la directiva \"DirectoryIndex\" sólo se puede especificar el nombre de un archivo. ¿Verdadero o Falso?",
                options: [
                    "Verdadero",
                    "Falso"
                ],
                correct: 1,
                explanation: "Falso. DirectoryIndex admite VARIOS nombres separados por espacios (por ejemplo DirectoryIndex index.html index.php) y Apache los prueba en el orden indicado hasta encontrar el primero que exista."
            },
            {
                question: "Cuando se establece en Apache un sistema de autenticación para el acceso a una determinada carpeta, el nombre de los usuarios que pueden acceder y sus contraseñas se encuentran almacenadas en un archivo de la carpeta llamado:",
                options: [
                    "userdir.",
                    "auth_basic.",
                    ".htpasswd.",
                    ".htaccess."
                ],
                correct: 2,
                explanation: ".htpasswd guarda las credenciales (usuarios y contraseñas cifradas), mientras que .htaccess contiene las directivas que configuran la restricción (AuthType, AuthName, AuthUserFile, Require...). No confundir ambos."
            },
            {
                question: "El encabezado Date de una respuesta HTTP indica:",
                options: [
                    "La fecha y hora en que ha terminado el envío del recurso solicitado.",
                    "La fecha y hora en que se recibió la petición.",
                    "La fecha y hora en que comenzó el envío del recurso solicitado.",
                    "La fecha y hora en que se inició el envío de la petición correspondiente a la respuesta."
                ],
                correct: 2,
                explanation: "La cabecera Date registra el instante en que el servidor origina el mensaje de respuesta y comienza su transmisión hacia el cliente; no indica cuándo se recibió la petición ni cuándo terminó el envío."
            },
            {
                question: "La directiva de Apache que establecería que por defecto se entregue a los clientes web el archivo principal.html cuando estos no especifiquen ningún archivo en la URL es:",
                options: [
                    "PrimaryDocument.",
                    "DocumentRoot.",
                    "DirectoryIndex.",
                    "ServerRoot."
                ],
                correct: 2,
                explanation: "Con DirectoryIndex principal.html, Apache sirve ese archivo automáticamente cuando el cliente solicita solo la ruta de un directorio. DocumentRoot define la raíz del sitio, ServerRoot el directorio de configuración del servidor y PrimaryDocument no existe como directiva."
            }
        ],
        "Test 3": [
            {
                question: "El sistema que sirve para establecer en un servidor HTTP desde qué equipos se podrían visitar las páginas web que hay en una determinada carpeta del servidor, es un sistema de:",
                options: [
                    "Control de acceso.",
                    "Autorización.",
                    "Autenticación.",
                    "Confidencialidad."
                ],
                correct: 0,
                explanation: "El control de acceso restringe o permite la entrada a un directorio según el ORIGEN de la petición (IP, subred o nombre de dominio del cliente). La autenticación, en cambio, identifica al usuario mediante credenciales (usuario/contraseña en .htpasswd, como vimos en el Test 2)."
            },
            {
                question: "La carpeta /etc/apache2/mods-available del servidor Apache contiene:",
                options: [
                    "Archivos de configuración de los módulos Apache.",
                    "Enlaces a los archivos de carga de los módulos Apache.",
                    "Los archivos de código fuente de los módulos Apache.",
                    "Los módulos Apache compilados."
                ],
                correct: 0,
                explanation: "mods-available guarda los ficheros de configuración (.conf) y de carga (.load) de TODOS los módulos instalados. Los enlaces simbólicos de los activos están en mods-enabled (Test 2) y los binarios compilados (.so) en /usr/lib/apache2/modules."
            },
            {
                question: "En los sistemas Linux Debian/Ubuntu se establece por defecto que el archivo principal de configuración del servidor Apache:",
                options: [
                    "Se encuentra en /var/www se llama index.html.",
                    "Se encuentra en /etc/apache2 y se llama http.conf.",
                    "Se encuentra en /etc/apache2 y se llama apache2.conf.",
                    "Se encuentra en /etc/apache2/sites-available y se llama default.conf."
                ],
                correct: 2,
                explanation: "En Debian/Ubuntu el fichero maestro es /etc/apache2/apache2.conf; en las distribuciones basadas en Red Hat se llama httpd.conf. /var/www es el DocumentRoot por defecto, no un archivo de configuración, y sites-available guarda la definición de los sitios virtuales."
            },
            {
                question: "El encabezado de petición HTTP que sirve para especificar el nombre y versión del navegador es:",
                options: [
                    "user-version.",
                    "referer.",
                    "user-agent.",
                    "version."
                ],
                correct: 2,
                explanation: "User-Agent informa al servidor del navegador, su versión, el motor de renderizado y el sistema operativo del cliente. Referer indica la página desde la que se llegó; user-version y version no son cabeceras HTTP."
            },
            {
                question: "Cuando un navegador web solicita a un servidor web, una página web formada por el documento html e incluyendo varias imágenes.",
                options: [
                    "El navegador envía un mensaje de petición para el documento html y otro para solicitar de todas las imágenes (siempre que sean del mismo tipo).",
                    "El navegador envía un solo mensaje de petición y el servidor le envía una respuesta con el documento html y otra respuesta por cada imagen.",
                    "El navegador envía un solo mensaje de petición y el servidor le envía una respuesta con el documento html y otra respuesta que incluye todas las imágenes.",
                    "El navegador envía un mensaje de petición por cada imagen."
                ],
                correct: 3,
                explanation: "Tras recibir y analizar el HTML inicial, el navegador realiza una petición HTTP INDEPENDIENTE por cada recurso enlazado (imágenes, CSS, scripts...), además de la petición del propio documento. El servidor no agrupa las imágenes en una única respuesta."
            },
            {
                question: "La directiva \"Allow from 10\" es incorrecta porqué detrás de Allow from hay que escribir una dirección IP o un nombre de dominio. ¿Verdadero o Falso?",
                options: [
                    "Verdadero",
                    "Falso"
                ],
                correct: 1,
                explanation: "Falso. Allow from admite direcciones IP PARCIALES para designar redes completas: escribir «Allow from 10» es válido y autoriza todo el rango 10.0.0.0/8. No hace falta una IP completa ni un nombre de dominio. (Directiva clásica de Apache 2.2; en 2.4 se usa Require ip)."
            },
            {
                question: "Escribe en minúsculas el nombre de la directiva de Apache que sirve para establecer que todos los archivos de un sitio web están bajo una determinada carpeta llamada _______.",
                options: [
                    "documentroot",
                    "directoryindex",
                    "serverroot",
                    "documentindex"
                ],
                correct: 0,
                explanation: "DocumentRoot —escrito en minúsculas, «documentroot», como pide el enunciado— define la ruta del directorio raíz desde el que Apache sirve los contenidos del sitio. Ojo: el corrector de Moodle compara cadenas literalmente y es sensible a mayúsculas, así que «DocumentRoot» no se daría por válido. Nota: era respuesta corta; aquí se ofrece como opción múltiple."
            },
            {
                question: "La directiva de configuración Apache \"keepalive\" establece:",
                options: [
                    "El tiempo máximo que puede durar una conexión HTTP con un cliente.",
                    "El número máximo de recursos que pueden ser enviados por el servidor en un mensaje de respuesta.",
                    "Si se mantiene una conexión con un cliente para la petición y envío de todos los recursos de una página.",
                    "El tiempo máximo que puede transcurrir desde que un cliente hace una petición hasta que hace la siguiente."
                ],
                correct: 2,
                explanation: "KeepAlive (On/Off) activa las conexiones persistentes HTTP: reutiliza una misma conexión TCP para pedir y recibir todos los recursos de una página en lugar de abrir una nueva por cada uno. La opción d describe KeepAliveTimeout y la b, MaxKeepAliveRequests."
            },
            {
                question: "Cuando en un navegador escribimos en la URL http://www.eduación.es nos conectamos con el puerto número _______ TCP del servidor.",
                options: [
                    "80",
                    "443",
                    "8080",
                    "53"
                ],
                correct: 0,
                explanation: "Al usar http:// sin especificar puerto, el navegador conecta por defecto al puerto 80 TCP. El 443 corresponde a https:// (Test 2), el 8080 es una alternativa habitual y el 53 es DNS. Nota: era una pregunta de respuesta corta/numérica; aquí se ofrece como opción múltiple."
            },
            {
                question: "WWW es:",
                options: [
                    "Un lenguaje de descripción de páginas web.",
                    "Uno protocolo de transmisión de páginas web.",
                    "El nombre de protocolo usado en la URL de una página web.",
                    "Una red de documentos."
                ],
                correct: 3,
                explanation: "La World Wide Web es un sistema o red mundial de documentos de hipertexto interconectados accesibles a través de Internet. HTML es el lenguaje de marcado y HTTP el protocolo de transferencia; WWW no es ni lo uno ni lo otro."
            }
        ]
    }
};
