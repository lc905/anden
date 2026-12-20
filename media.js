// Diálogos: A|inglés|español. Lecturas: inglés|español. q: pregunta | correcta | falsa | falsa
window.DIALOGUES = [
{l:'A1',t:'En la cafetería',d:`A|Good morning! What would you like?|¡Buenos días! ¿Qué desea?
B|Hello. I'd like a coffee with milk, please.|Hola. Quisiera un café con leche, por favor.
A|Of course. Anything to eat?|Claro. ¿Algo de comer?
B|Yes, a cheese sandwich, please.|Sí, un bocadillo de queso, por favor.
A|That's six pounds fifty.|Son seis libras con cincuenta.
B|Here you are. Can I sit by the window?|Aquí tiene. ¿Puedo sentarme junto a la ventana?
A|Yes, that table is free.|Sí, esa mesa está libre.
B|Great, thank you very much.|Estupendo, muchas gracias.`,
q:`What does the customer drink?|Coffee with milk|Black tea|Orange juice
How much is it?|£6.50|£5.60|£16.50
Where does the customer want to sit?|By the window|Near the door|Outside`},
{l:'A1',t:'¿Dónde está la estación?',d:`A|Excuse me, is there a train station near here?|Perdone, ¿hay una estación de tren cerca?
B|Yes, there is. It's on Green Street.|Sí. Está en Green Street.
A|How do I get there?|¿Cómo llego?
B|Go straight on and turn left at the bank.|Siga todo recto y gire a la izquierda en el banco.
A|Is it far?|¿Está lejos?
B|No, it's only five minutes on foot.|No, son solo cinco minutos a pie.
A|Thank you for your help!|¡Gracias por su ayuda!
B|You're welcome. Have a nice day.|De nada. Que tenga un buen día.`,
q:`Where do you turn left?|At the bank|At the park|At the hotel
How long does it take?|Five minutes|Fifteen minutes|Fifty minutes`},
{l:'A2',t:'En el médico',d:`A|Hello, come in. What seems to be the problem?|Hola, pase. ¿Qué le ocurre?
B|I have a sore throat and a terrible headache.|Me duele la garganta y tengo un dolor de cabeza horrible.
A|How long have you felt like this?|¿Desde cuándo se encuentra así?
B|Since Monday. I didn't sleep last night.|Desde el lunes. Anoche no dormí.
A|Do you have a fever?|¿Tiene fiebre?
B|Yes, it was thirty-eight this morning.|Sí, esta mañana tenía treinta y ocho.
A|It's probably the flu. You should rest and drink lots of water.|Probablemente sea gripe. Debería descansar y beber mucha agua.
B|Do I have to take any medicine?|¿Tengo que tomar alguna medicina?
A|Yes, take one of these every eight hours.|Sí, tome una de estas cada ocho horas.`,
q:`When did the problem start?|On Monday|Last night|This morning
What does the doctor think it is?|The flu|A broken arm|An allergy
How often must the patient take the medicine?|Every eight hours|Eight times a day|Once a day`},
{l:'A2',t:'Reserva de hotel',d:`A|Riverside Hotel, how can I help you?|Hotel Riverside, ¿en qué puedo ayudarle?
B|Hi, I'd like to book a double room for two nights.|Hola, quisiera reservar una habitación doble para dos noches.
A|Certainly. What dates are you looking for?|Por supuesto. ¿Para qué fechas?
B|From the thirteenth to the fifteenth of May.|Del trece al quince de mayo.
A|We have a room with a view of the river. It's ninety pounds a night.|Tenemos una habitación con vistas al río. Son noventa libras por noche.
B|Is breakfast included?|¿Está incluido el desayuno?
A|Yes, it is. It's served until ten.|Sí. Se sirve hasta las diez.
B|Perfect. I'll take it.|Perfecto. Me la quedo.`,
q:`When does the guest arrive?|On 13 May|On 30 May|On 15 May
How much are two nights?|£180|£90|£190
What is included?|Breakfast|Parking|Dinner`},
{l:'B1',t:'Compartir piso',d:`A|So, how long have you been looking for a flat?|Bueno, ¿cuánto llevas buscando piso?
B|For about a month. Everything is so expensive these days.|Más o menos un mes. Todo está carísimo últimamente.
A|Tell me about it. The last person paid six hundred, bills included.|Dímelo a mí. La última persona pagaba seiscientos, gastos incluidos.
B|That sounds fair. Are there any house rules?|Me parece justo. ¿Hay normas en la casa?
A|Just the usual. We take turns cleaning, and no loud music after eleven.|Las normales. Nos turnamos para limpiar y nada de música alta después de las once.
B|That suits me. I usually get up early for work.|Me viene bien. Suelo madrugar por el trabajo.
A|What do you do?|¿A qué te dedicas?
B|I'm a nurse, so I sometimes work nights.|Soy enfermera, así que a veces trabajo de noche.
A|No problem at all. When could you move in?|Ningún problema. ¿Cuándo podrías mudarte?
B|As soon as you like, actually.|En realidad, cuando quieras.`,
q:`How much was the rent?|£600 with bills|£600 plus bills|£500 with bills
What is not allowed after eleven?|Loud music|Cooking|Visitors
What is B's job?|A nurse|A cleaner|A musician`},
{l:'B1',t:'Una queja en la tienda',d:`A|Hi, I bought these headphones last week and they've stopped working.|Hola, compré estos auriculares la semana pasada y han dejado de funcionar.
B|I'm sorry to hear that. Do you have the receipt?|Lo siento. ¿Tiene el tique?
A|I'm afraid I've lost it, but I paid by card.|Me temo que lo he perdido, pero pagué con tarjeta.
B|That's fine. We can look it up. What exactly is wrong with them?|No pasa nada, podemos buscarlo. ¿Qué les pasa exactamente?
A|There's no sound on the left side.|No se oye nada por el lado izquierdo.
B|I see. Would you prefer a refund or a replacement?|Entiendo. ¿Prefiere un reembolso o un cambio?
A|I'd rather have a new pair, if that's possible.|Preferiría unos nuevos, si es posible.
B|We've run out, but we're expecting more on Thursday.|Se nos han agotado, pero esperamos más el jueves.
A|In that case, I'll come back then.|En ese caso, volveré entonces.`,
q:`Why is the receipt not needed?|The customer paid by card|The shop remembers the customer|It is online
What is the problem?|One side is silent|The colour is wrong|They are too loud
What will the customer do?|Return on Thursday|Take the money|Buy another brand`},
{l:'B2',t:'Entrevista de trabajo',d:`A|Thanks for coming in. Could you tell me a bit about your background?|Gracias por venir. ¿Podría hablarme un poco de su trayectoria?
B|Of course. I've spent the last six years in customer service, the last two as team leader.|Claro. Llevo seis años en atención al cliente, los dos últimos como jefa de equipo.
A|And what would you say is your biggest achievement?|¿Y cuál diría que es su mayor logro?
B|I redesigned the way we handled complaints, which cut response times by forty per cent.|Rediseñé la gestión de las quejas, lo que redujo los tiempos de respuesta un cuarenta por ciento.
A|Impressive. How do you cope with pressure?|Impresionante. ¿Cómo lleva la presión?
B|I set priorities early, and I'm not afraid to ask for help when I need it.|Marco prioridades pronto y no me da miedo pedir ayuda cuando la necesito.
A|Why do you want to leave your current job?|¿Por qué quiere dejar su trabajo actual?
B|I've learnt a great deal there, but I'm ready for a bigger challenge.|He aprendido muchísimo allí, pero estoy lista para un reto mayor.
A|If we offered you the position, when could you start?|Si le ofreciéramos el puesto, ¿cuándo podría empezar?
B|I'd have to give a month's notice, so early March would be ideal.|Tendría que avisar con un mes, así que principios de marzo sería ideal.`,
q:`How long has the candidate been a team leader?|Two years|Six years|Forty months
What was the result of the redesign?|Faster responses|More complaints|A bigger team
Why can't the candidate start immediately?|A month's notice is required|There is a holiday planned|The contract ends in June`},
{l:'B2',t:'Un malentendido',d:`A|You seem a bit off today. Is everything all right?|Hoy pareces un poco rara. ¿Va todo bien?
B|To be honest, I was hurt that you didn't turn up on Saturday.|Si te soy sincera, me dolió que no aparecieras el sábado.
A|Saturday? I thought we'd agreed on Sunday!|¿El sábado? ¡Creía que habíamos quedado el domingo!
B|I waited for over an hour. I must have called you five times.|Esperé más de una hora. Debí de llamarte cinco veces.
A|My phone had died. I should have checked the date, I'm so sorry.|Me había quedado sin batería. Debería haber comprobado la fecha, lo siento mucho.
B|I suppose I could have sent you a reminder.|Supongo que yo podría haberte mandado un recordatorio.
A|No, it's on me. Let me make it up to you. Dinner tonight?|No, es culpa mía. Deja que te lo compense. ¿Cenamos esta noche?
B|All right. But you're picking me up, so you can't get the day wrong.|Vale. Pero me recoges tú, así no te equivocas de día.`,
q:`Why was B upset?|A didn't come on Saturday|A forgot B's birthday|A was rude on the phone
Why didn't A answer?|The battery was dead|A was at work|A was angry
What does "it's on me" mean here?|It's my responsibility|It's in my pocket|I don't care`},
{l:'C1',t:'Negociar un presupuesto',d:`A|I've been through your proposal, and I have to say the figures raised a few eyebrows.|He repasado su propuesta y debo decir que las cifras han sorprendido a más de uno.
B|I appreciate your candour. Which part concerns you most?|Agradezco su franqueza. ¿Qué parte le preocupa más?
A|The timeline, mainly. Nine months strikes us as rather generous.|El calendario, sobre todo. Nueve meses nos parecen un tanto holgados.
B|We could bring it down to seven, provided that your team signs off on designs within a week.|Podríamos bajarlo a siete, siempre que su equipo apruebe los diseños en una semana.
A|That's doable. And is there any room for manoeuvre on the price?|Eso es factible. ¿Y hay margen de maniobra en el precio?
B|Not a great deal, I'm afraid, but we might waive the maintenance fee for the first year.|No mucho, me temo, pero podríamos no cobrar el mantenimiento el primer año.
A|Now you're talking. Throw in the training and I think we can shake on it.|Eso ya me gusta más. Incluya la formación y creo que podemos cerrar el trato.
B|Let me run it past my director, but I don't foresee any objections.|Déjeme consultarlo con mi directora, aunque no preveo objeciones.`,
q:`What worries A most?|The length of the project|The quality of the designs|The size of the team
What will B possibly not charge?|First-year maintenance|The training|The designs
What does "run it past my director" mean?|Ask for the director's approval|Hide it from the director|Race against the director`},
{l:'C1',t:'Un debate sobre el teletrabajo',d:`A|I can't help feeling that remote work has been somewhat oversold.|No puedo evitar sentir que el teletrabajo se ha vendido algo más de la cuenta.
B|Really? If anything, I'd say its benefits have been played down.|¿En serio? En todo caso, diría que se han minimizado sus ventajas.
A|Productivity may hold up, but what about spontaneity? Ideas tend to come about by the coffee machine.|La productividad quizá se mantenga, pero ¿y la espontaneidad? Las ideas suelen surgir junto a la máquina de café.
B|That's a fair point, though I suspect it's more myth than fact.|Es un buen argumento, aunque sospecho que es más mito que realidad.
A|Not to mention new starters, who are left to fend for themselves.|Por no hablar de los recién llegados, que tienen que apañárselas solos.
B|There I'm inclined to agree. Onboarding is the weak link.|Ahí me inclino a darte la razón. La acogida es el punto débil.
A|So we meet in the middle: a couple of days in the office?|Entonces, punto medio: ¿un par de días en la oficina?
B|As long as those days have a purpose, I'm all for it.|Mientras esos días tengan un propósito, me parece perfecto.`,
q:`What is A's attitude to remote work?|Sceptical|Enthusiastic|Indifferent
On which point does B agree?|New employees get too little support|Coffee machines create ideas|Productivity has fallen
"I'm all for it" means B|supports the idea|is doing it alone|is tired of it`},
{l:'C2',t:'Entre líneas',d:`A|So, what did you make of Julian's play?|Bueno, ¿qué te pareció la obra de Julian?
B|Well, it was certainly… ambitious.|Bueno, desde luego fue… ambiciosa.
A|That bad?|¿Tan mala?
B|Let's just say I've never been so grateful for an interval.|Digamos que nunca he agradecido tanto un descanso.
A|Oh dear. And he's asked you for feedback, hasn't he?|Madre mía. Y te ha pedido tu opinión, ¿verdad?
B|He has. I told him the lighting was exquisite.|Sí. Le dije que la iluminación era exquisita.
A|You're a coward.|Eres una cobarde.
B|I prefer "diplomat". Mind you, the poor man did look rather crestfallen.|Prefiero «diplomática». Eso sí, al pobre se le veía bastante abatido.
A|He isn't daft. Praise the lighting and you've damned the script.|No es tonto. Si elogias la iluminación, has condenado el guion.`,
q:`What did B really think of the play?|It was poor|It was brilliant|It was too short
Why is praising the lighting an insult?|It avoids mentioning the script|Julian did the lighting|The theatre was dark
"Crestfallen" means|disappointed|furious|proud`},
{l:'C2',t:'Una disculpa con matices',d:`A|I gather I owe you an apology.|Tengo entendido que te debo una disculpa.
B|You gather? How very gracious.|¿Tienes entendido? Qué detalle.
A|All right, fair enough. I was out of line, and in front of the whole board, no less.|Vale, tienes razón. Me pasé de la raya, y nada menos que delante de todo el consejo.
B|It wasn't so much what you said as the relish with which you said it.|No fue tanto lo que dijiste como el regodeo con que lo dijiste.
A|That stings, but I can't argue with it.|Eso escuece, pero no puedo rebatirlo.
B|Look, I'm not one to bear a grudge. Just don't make a habit of it.|Mira, no soy rencorosa. Pero no lo tomes por costumbre.
A|You have my word. For what it's worth, your numbers were spot on.|Tienes mi palabra. Por si sirve de algo, tus cifras eran exactas.
B|I know they were. That's rather what made it so galling.|Ya lo sé. Eso es precisamente lo que lo hizo tan irritante.`,
q:`How does B first react?|With sarcasm|With tears|With real gratitude
What hurt B most?|A's obvious enjoyment|The wrong figures|A's silence
"Spot on" means|exactly right|slightly wrong|very visible`}
];
window.READINGS = [
{l:'A1',t:'A day with Emma',d:`Emma lives in a small flat in Bristol.|Emma vive en un piso pequeño en Bristol.
She gets up at half past six every day.|Se levanta a las seis y media todos los días.
She has tea and toast for breakfast, and then she walks to work.|Desayuna té y tostadas y luego va andando al trabajo.
Emma is a baker. She makes bread and cakes.|Emma es panadera. Hace pan y tartas.
Her favourite part of the day is early morning, because the streets are quiet.|Su parte favorita del día es la primera hora, porque las calles están tranquilas.
She finishes work at two o'clock.|Termina de trabajar a las dos.
In the afternoon she plays tennis with her brother.|Por la tarde juega al tenis con su hermano.
She goes to bed early, but on Saturdays she goes dancing.|Se acuesta temprano, pero los sábados sale a bailar.`,
q:`What does Emma make at work?|Bread and cakes|Tea|Clothes
How does she go to work?|On foot|By bus|By car
When does she go dancing?|On Saturdays|Every day|On Sundays`},
{l:'A2',t:'The lost suitcase',d:`Last summer, Daniel flew to Edinburgh for a wedding.|El verano pasado Daniel voló a Edimburgo para una boda.
When he arrived, his suitcase wasn't there.|Cuando llegó, su maleta no estaba.
His suit, his shoes and the present were inside it.|Dentro estaban el traje, los zapatos y el regalo.
The wedding was the next morning, and all the shops were closed.|La boda era a la mañana siguiente y todas las tiendas estaban cerradas.
The man at his hotel listened to the story and smiled.|El hombre del hotel escuchó la historia y sonrió.
"We are the same size," he said. "Have you ever worn a kilt?"|«Tenemos la misma talla», dijo. «¿Te has puesto alguna vez un kilt?»
Daniel went to the wedding in a Scottish skirt and danced all night.|Daniel fue a la boda con una falda escocesa y bailó toda la noche.
His suitcase arrived two days later, but he wasn't angry at all.|La maleta llegó dos días después, pero él no estaba nada enfadado.`,
q:`Why was Daniel in Edinburgh?|For a wedding|For work|To study
Who helped him?|A man at the hotel|The bride|A shop assistant
How did he feel in the end?|Not angry|Furious|Afraid`},
{l:'B1',t:'The phone-free café',d:`When Nora opened her café, she made one unusual rule: no phones.|Cuando Nora abrió su café puso una norma poco habitual: nada de móviles.
Customers leave their devices in a wooden box by the door and get them back when they go.|Los clientes dejan sus dispositivos en una caja de madera junto a la puerta y los recuperan al irse.
Her friends warned her that nobody would come.|Sus amigos le advirtieron de que no iría nadie.
For the first few weeks, they seemed to be right.|Las primeras semanas parecían tener razón.
Then a journalist who had stopped for a quick coffee ended up staying for three hours.|Entonces una periodista que había parado a tomar un café rápido acabó quedándose tres horas.
She wrote that she had talked to a stranger for the first time in years.|Escribió que había hablado con un desconocido por primera vez en años.
Since the article was published, the café has been full every weekend.|Desde que se publicó el artículo, el café se llena todos los fines de semana.
Nora says the rule isn't against technology.|Nora dice que la norma no va contra la tecnología.
"If people want to look at a screen, they can do that at home," she explains. "Here, they can look at each other."|«Si la gente quiere mirar una pantalla, puede hacerlo en casa», explica. «Aquí pueden mirarse unos a otros».`,
q:`What happens to customers' phones?|They are kept in a box|They are switched to silent|They are sold
Why did the café become popular?|A journalist wrote about it|The coffee was cheap|Nora's friends advertised it
What does Nora want people to do?|Pay attention to each other|Stop using technology for ever|Read newspapers`},
{l:'B2',t:'Why we procrastinate',d:`Most of us assume that procrastination is simply a matter of poor time management.|La mayoría damos por hecho que procrastinar es solo cuestión de gestionar mal el tiempo.
Many psychologists, however, see it as a problem of managing emotions.|Sin embargo, muchos psicólogos lo ven como un problema de gestión de las emociones.
We don't avoid a task because we lack the time, but because it makes us feel bored, anxious or insecure.|No evitamos una tarea porque nos falte tiempo, sino porque nos aburre, nos angustia o nos hace sentir inseguros.
Putting it off brings instant relief, and that relief acts as a reward.|Posponerla alivia al instante, y ese alivio funciona como recompensa.
The trouble is that the feeling doesn't last, and guilt soon takes its place.|El problema es que la sensación no dura, y pronto la sustituye la culpa.
Surprisingly, being hard on yourself tends to make matters worse.|Sorprendentemente, ser duro contigo mismo suele empeorar las cosas.
A kinder approach seems to work better: forgive yourself and make the first step ridiculously small.|Un enfoque más amable parece funcionar mejor: perdónate y haz que el primer paso sea ridículamente pequeño.
Don't write the essay; just open the document and write one bad sentence.|No escribas el trabajo; solo abre el documento y escribe una mala frase.
Once you have started, carrying on is usually easier than you had feared.|Una vez que has empezado, seguir suele ser más fácil de lo que temías.`,
q:`According to the text, procrastination is mainly about|emotions|laziness|bad calendars
Why does putting things off feel good?|It gives immediate relief|It saves time|It impresses others
What does the writer recommend?|Starting with a tiny step|Punishing yourself|Working at night`},
{l:'C1',t:'The vanishing dark',d:`For most of human history, nightfall meant darkness; today, for much of the planet, it means a dull orange glow.|Durante casi toda la historia humana, el anochecer significó oscuridad; hoy, para buena parte del planeta, significa un apagado resplandor anaranjado.
Many city children have never laid eyes on the Milky Way.|Muchos niños de ciudad nunca han visto la Vía Láctea.
It would be easy to dismiss this as mere nostalgia, yet the consequences reach well beyond the aesthetic.|Sería fácil descartarlo como simple nostalgia, pero las consecuencias van mucho más allá de lo estético.
Migrating birds are drawn off course by lit towers, while newly hatched turtles, mistaking street lamps for the moon, crawl away from the sea.|Las torres iluminadas desvían a las aves migratorias, y las tortugas recién nacidas, que confunden las farolas con la luna, se arrastran lejos del mar.
Nor are we immune: light in the evening can disturb our sleep.|Tampoco nosotros somos inmunes: la luz nocturna puede alterar nuestro sueño.
What sets light pollution apart from other environmental ills is how readily it can be reversed.|Lo que distingue a la contaminación lumínica de otros males ambientales es lo fácil que resulta revertirla.
Shield a lamp, dim it after midnight, and the stars return at once.|Apantalla una farola, atenúala pasada la medianoche y las estrellas vuelven enseguida.
Few problems can be solved, quite literally, at the flick of a switch.|Pocos problemas pueden resolverse, literalmente, pulsando un interruptor.`,
q:`Why do young turtles go the wrong way?|They confuse lamps with the moon|They follow birds|They are afraid of the sea
What makes light pollution different from other problems?|It can be undone easily|It only affects cities|It is purely aesthetic
The final sentence is|a play on words|a criticism of science|a statistic`},
{l:'C2',t:'In praise of the unfinished',d:`There is a particular tyranny in the idea that whatever is begun must be brought to completion.|Hay una tiranía peculiar en la idea de que todo lo que se empieza debe llevarse a término.
We persevere with tedious novels as though the author were standing over us, arms folded.|Perseveramos con novelas tediosas como si el autor estuviera encima de nosotros, de brazos cruzados.
Yet some of the works we most revere were abandoned rather than finished.|Y, sin embargo, algunas de las obras que más veneramos se abandonaron, más que terminarse.
Schubert left a symphony with two complete movements, and no one leaves the hall feeling short-changed.|Schubert dejó una sinfonía con dos movimientos completos, y nadie sale de la sala sintiéndose estafado.
To leave a thing undone is not invariably a failure of nerve; it may be the verdict of a discerning mind.|Dejar algo sin hacer no es siempre falta de valor; puede ser el veredicto de una mente perspicaz.
This is not, I hasten to add, a charter for the idle.|Me apresuro a añadir que esto no es una patente para holgazanes.
The washing-up will not be redeemed by any appeal to Schubert.|Ninguna apelación a Schubert redimirá los platos sucios.
But where the only witness is our own pride, we might do worse than to close the book, quietly, at page ninety.|Pero cuando el único testigo es nuestro propio orgullo, no estaría mal cerrar el libro, en silencio, en la página noventa.`,
q:`What is the writer's main claim?|Not finishing can be wise|All novels are tedious|Artists are lazy
The line about washing-up is meant to be|humorous|threatening|nostalgic
"We might do worse than to close the book" means|closing it is a reasonable choice|closing it is the worst choice|we must finish it`}
];
// Pares mínimos para hispanohablantes
window.SOUNDS = [
{t:'ship / sheep',s:'/ɪ/ · /iː/',tip:'El español solo tiene una «i». La de <b>sheep</b> es larga y tensa, con los labios estirados. La de <b>ship</b> es corta y relajada, a medio camino entre «i» y «e».',p:'ship sheep;live leave;bit beat;fill feel;sit seat;chip cheap',f:'Please sit in this seat.;These shoes fit my feet.;He will leave, but I live here.'},
{t:'very / berry',s:'/v/ · /b/',tip:'En español «v» y «b» suenan igual; en inglés no. Para la <b>v</b>, apoya los dientes superiores en el labio inferior y deja salir el aire vibrando. Para la <b>b</b>, cierra los dos labios.',p:'very berry;vest best;vote boat;van ban;vet bet;vowel bowel',f:'I have a very big van.;Vicky voted for the best vet.;The vest is above the box.'},
{t:'think / sink',s:'/θ/ · /s/',tip:'La <b>th</b> de «think» es como la «z» de Madrid: la punta de la lengua entre los dientes. Si dices «sink», hablas de hundirte.',p:'think sink;thumb sum;mouth mouse;path pass;thick sick;worth worse',f:'I think it is worth it.;Thank you for the third thing.;My mouth is as dry as a desert.'},
{t:'they / day',s:'/ð/ · /d/',tip:'La <b>th</b> de «they» es como la «d» suave de «nada», con la lengua entre los dientes. La <b>d</b> inglesa es un golpe seco detrás de los dientes.',p:'they day;then den;those doze;breathe breed;though dough;worthy wordy',f:'They breathe the fresh air.;This is the other brother.;Those days are gone, though.'},
{t:'share / chair',s:'/ʃ/ · /tʃ/',tip:'La <b>sh</b> es el sonido con que pides silencio: «shhh», continuo. La <b>ch</b> es la española, con un golpe al empezar.',p:'share chair;shop chop;shoes choose;wash watch;cash catch;sheep cheap',f:'She chose the cheap shoes.;Watch me wash the dishes.;Share your chair with Charlie.'},
{t:'yet / jet',s:'/j/ · /dʒ/',tip:'La <b>y</b> de «yet» es suave, casi una «i»: «iet». La <b>j</b> de «jet» empieza con un golpe, «dch». «Yes» no es «jess».',p:'yet jet;yes Jess;year jeer;yam jam;use juice;yolk joke',f:'Yes, Jess is here this year.;You usually use a yellow jug.;The jet has not landed yet.'},
{t:'cat / cut',s:'/æ/ · /ʌ/',tip:'Para <b>cat</b>, abre mucho la boca, entre «a» y «e». Para <b>cut</b>, boca casi relajada, una «a» corta y seca.',p:'cat cut;hat hut;bad bud;ran run;match much;cap cup',f:'The cat ran under the hut.;My cup is as black as that cap.;Such a bad match is no fun.'},
{t:'space / Spain',s:'s + consonante',tip:'No pongas una «e» delante: es <b>Spain</b>, no «espain». Empieza directamente con la «s», como una serpiente: sssspain.',p:'state estate;steam esteem;spy espy;squire esquire;strange estrange;special especial',f:'I speak Spanish in Spain.;The school starts in September.;Strong students study statistics.'},
{t:'worked / wanted',s:'final -ed',tip:'La -ed tiene tres sonidos: <b>/t/</b> en worked, <b>/d/</b> en played, e <b>/ɪd/</b> solo tras t o d: wanted, needed. «Worked» es una sola sílaba.',p:'work worked;play played;want wanted;need needed;look looked;stop stopped',f:'I worked and then I rested.;She looked at me and laughed.;We wanted to dance, so we danced.'},
{t:'thing / thin',s:'/ŋ/ · /n/',tip:'En <b>thing</b> la lengua toca atrás, como en «mango» sin llegar a pronunciar la «g». En <b>thin</b> toca detrás de los dientes.',p:'thing thin;sing sin;king kin;wing win;ring rin;rang ran',f:'The king is singing a long song.;Nothing is wrong this morning.;I am bringing a thin ring.'},
{t:'cheap / cheat',s:'consonantes finales',tip:'El español casi nunca termina en p, t, k, d o g. En inglés esa última consonante cambia la palabra: pronúnciala siempre.',p:'cheap cheat;cap cab;back bag;right ride;rope road;seat seed',f:'Put the big bag at the back.;I like that red cup.;Stop, the road is wet and dark.'},
{t:'hat / at',s:'/h/',tip:'La <b>h</b> inglesa sí suena: es solo aire, como empañar un cristal. No es la «j» española, que raspa.',p:'hat at;heat eat;hair air;hold old;hear ear;hate ate',f:'He hit his head in the hall.;How happy is Harry at home?;Her hair is in her hand.'}
];
window.SCENES = [
{t:'Charla libre',l:'A1',r:'a friendly English friend',g:'Have a relaxed chat about the learner\'s day, tastes and plans.',o:'Hi! It\'s lovely to see you. How was your day?'},
{t:'Pedir en un restaurante',l:'A1',r:'a waiter in a London restaurant',g:'Take the order, offer drinks and dessert, bring the bill.',o:'Good evening! Welcome. Do you have a reservation?'},
{t:'Comprar ropa',l:'A2',r:'a shop assistant in a clothes shop',g:'Help with size, colour, price and payment.',o:'Hello there! Are you looking for anything in particular?'},
{t:'En el aeropuerto',l:'A2',r:'a check-in agent at Heathrow',g:'Check passport, luggage and seat. There is a short delay.',o:'Good morning. May I see your passport, please?'},
{t:'Buscar piso',l:'B1',r:'a landlord showing a flat in Manchester',g:'Discuss rent, rules, bills and moving date.',o:'Hi, come in! So, what do you think of the living room?'},
{t:'Primera cita',l:'B1',r:'someone on a first date in a café',g:'Keep a light, respectful conversation about hobbies, travel and work.',o:'Hey! Sorry, have you been waiting long? What would you like to drink?'},
{t:'Entrevista de trabajo',l:'B2',r:'a hiring manager',g:'First ask what job it is, then ask typical interview questions one by one.',o:'Thanks for coming in today. First of all, which position are you applying for?'},
{t:'Reclamar por teléfono',l:'B2',r:'a polite but stubborn customer service agent',g:'The learner received a broken product. Resist a little before solving it.',o:'Customer services, you\'re speaking to Alex. How can I help?'},
{t:'Debate',l:'C1',r:'a sharp but friendly debating partner',g:'Ask the learner for a topic, then take the opposite side with good arguments.',o:'I\'m in the mood for a good argument. What topic shall we debate?'},
{t:'Negociar un contrato',l:'C1',r:'a procurement director',g:'Negotiate price, deadline and conditions. Push back.',o:'I\'ve read your proposal. Frankly, the price is higher than we expected. Can you justify it?'},
{t:'Humor e ironía',l:'C2',r:'a dry-witted British colleague',g:'Use irony, idioms and understatement. Explain nothing unless asked.',o:'Well, that meeting was a triumph, wasn\'t it? Only two hours to decide nothing.'},
{t:'Explicar algo complejo',l:'C2',r:'a curious radio interviewer',g:'Interview the learner about something they know well. Ask precise follow-ups and demand nuance.',o:'Welcome to the programme. Tell our listeners: what do you know more about than most people?'}
];
window.PROMPTS = [
{l:'A1',t:'Preséntate',p:'Write 4 sentences about yourself: name, city, job, what you like.',m:'My name is Sara and I am twenty-eight years old. I live in Valencia with my sister. I work in a school. I like music and I love cooking.'},
{l:'A1',t:'Tu rutina',p:'Describe a normal day. Use: get up, have breakfast, work, go to bed.',m:'I get up at seven and have breakfast at home. I start work at nine. In the evening I cook dinner and read. I go to bed at eleven.'},
{l:'A2',t:'Tu último viaje',p:'Write about your last trip: where, when, who with, and the best moment.',m:'Last summer I went to Portugal with two friends. We stayed in a small hotel near the sea. The food was cheap and delicious. The best moment was the last night, when we danced on the beach.'},
{l:'A2',t:'Mensaje a un amigo',p:'Invite a friend to dinner. Say when, where, and ask them to bring something.',m:'Hi Tom! Are you free on Friday? I\'m going to make paella at my place at eight. Can you bring some drinks? I hope you can come!'},
{l:'B1',t:'Una opinión',p:'Is it better to live in a city or in a village? Give two reasons and one example.',m:'In my opinion, living in a village is better, although it depends on your age. Firstly, life is cheaper and quieter. Secondly, people know each other. For example, when I was ill last year, my neighbours brought me food every day.'},
{l:'B1',t:'Carta de queja',p:'You bought something online and it arrived broken. Write to the shop.',m:'Dear Sir or Madam, I am writing about the lamp I ordered on 3 May. When it arrived, the glass was broken. I would like a refund or a new lamp. I have attached two photos. I look forward to hearing from you.'},
{l:'B2',t:'Correo profesional',p:'Ask your boss to work from home two days a week. Be polite and persuasive.',m:'Hi Helen, I was wondering if we could discuss my working arrangements. I would like to work from home on Tuesdays and Thursdays. Those are the days when I write reports, so fewer interruptions would help me finish them sooner. I would be happy to try it for a month and then review the results with you.'},
{l:'B2',t:'Una decisión difícil',p:'Describe a difficult decision. What would have happened if you had chosen differently?',m:'Five years ago I turned down a job abroad in order to stay close to my family. If I had accepted it, I would have earned far more. However, I would have missed my nephew\'s first years. In hindsight, I have no regrets.'},
{l:'C1',t:'Ensayo breve',p:'"Social media does more harm than good." Discuss both sides and reach a nuanced conclusion.',m:'Few inventions divide opinion as sharply as social media. Critics contend that it erodes attention and fuels comparison, and they have a point. Yet it has also given a voice to people who were seldom heard. What matters, arguably, is not the tool itself but the terms on which we use it.'},
{l:'C1',t:'Reseña',p:'Review a book or film. Avoid "very" and "good". Use precise adjectives.',m:'Slow, austere and quietly devastating, the film follows a widow who refuses to sell her house. Little happens, yet not a single scene feels superfluous. The lead performance is outstanding, conveying more with a glance than most scripts manage in a page.'},
{l:'C2',t:'Columna de opinión',p:'Write an ironic column about a minor annoyance of modern life.',m:'I have been invited, yet again, to rate my experience. The experience in question was buying a bin. It was, I can report, a bin-buying experience of the first order: money changed hands, and a bin ensued. I gave it four stars, lest the bin become complacent.'},
{l:'C2',t:'Descripción literaria',p:'Describe an empty place at dawn. Use verbs of manner instead of adverbs.',m:'Dawn seeped into the station. A lamp flickered, thought better of it, and died. Somewhere a shutter rattled; a pigeon strutted along the platform as though it had bought the place. The first train loomed out of the mist and sighed to a halt, for nobody.'}
];
