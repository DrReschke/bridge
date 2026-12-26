/* Bruntons Lexikon: das Wichtigste aus der gro\u00dfen Wissensdatenbank, f\u00fcr Kinder erkl\u00e4rt.
   Eintrag: [Frage, Antwort, Karten (z. B. 'S14 H13'), Lektion, Art der \u00dcbung auf dem Spielplatz oder leer] */
window.KidsLexikon = [
  ['Karten und Punkte', 'brunton', [
    ['Welche Karte ist die h\u00f6chste?', 'Das Ass ist der Chef. Danach kommen K\u00f6nig, Dame und Bube, dann die 10 und immer weiter runter bis zur 2.', 'S14 S13 S12 S11 S10', 2, 'karte'],
    ['Was sind Oberfarben und Unterfarben?', 'Pik und Coeur sind die zwei hohen Farben, sie hei\u00dfen Oberfarben. Karo und Treff sind die zwei kleinen, sie hei\u00dfen Unterfarben.', 'S14 H14 D14 C14', 2, 'oberUnter'],
    ['Was hei\u00dft Figur?', 'Ass, K\u00f6nig, Dame und Bube hei\u00dfen Figuren. Sie sind stark und bringen Punkte. Alle anderen Karten sind kleine Karten.', 'H14 H13 H12 H11', 2, 'karte'],
    ['Wie viele Punkte bringt eine Karte?', 'Ass 4, K\u00f6nig 3, Dame 2, Bube 1. Alle anderen Karten z\u00e4hlen null. Zusammen gibt es im ganzen Spiel 40 Punkte.', 'S14 S13 S12 S11', 8, 'hcp'],
    ['Wann ist mein Blatt gut?', 'Es gibt 40 Punkte f\u00fcr vier Spieler, also hat jeder ungef\u00e4hr 10. Mit 12 oder mehr Punkten hast du ein starkes Blatt.', '', 8, 'hcp'],
    ['Warum sind lange Farben gut?', 'Hast du von einer Farbe viele Karten, haben die anderen bald keine mehr. Dann gewinnt sogar deine kleine 3 einen Stich!', 'C14 C13 C9 C6 C4 C3', 17, 'laenge']]],
  ['Stiche und Trumpf', 'freddy', [
    ['Was ist ein Stich?', 'Jeder legt eine Karte in die Mitte. Diese vier Karten sind ein Stich. Die h\u00f6chste Karte der Farbe, die zuerst lag, gewinnt.', 'D9 D13 D4 D11', 4, 'stich'],
    ['Was hei\u00dft bedienen?', 'Liegt zuerst Coeur, musst du auch Coeur legen, wenn du eins hast. Erst wenn du keins mehr hast, darfst du etwas anderes legen.', 'H10 H4', 5, 'spielen'],
    ['Was macht Trumpf?', 'Trumpf ist die Superfarbe. Hast du keine Karte der gespielten Farbe, darfst du Trumpf legen. Dann schl\u00e4gt sogar deine 2 ein Ass.', 'D14 S2', 6, 'stichT'],
    ['Was hei\u00dft Sans Atout?', 'Das ist Franz\u00f6sisch und hei\u00dft: ohne Trumpf. Dann gibt es keine Superfarbe. Nur die Farbe z\u00e4hlt, die zuerst gelegt wurde.', '', 10, 'trumpfSA'],
    ['Wer spielt als N\u00e4chster aus?', 'Wer den Stich gewonnen hat, legt die erste Karte f\u00fcr den n\u00e4chsten Stich.', '', 4, 'stich']]],
  ['Am Tisch', 'elke', [
    ['Wer ist mein Partner?', 'Das Kind, das dir gegen\u00fcbersitzt. Ihr gewinnt zusammen und ihr verliert zusammen.', '', 1, 'partner'],
    ['Wie werden die Karten verteilt?', 'Einer gibt reihum, immer nach links, eine Karte nach der anderen. Am Ende hat jeder 13.', '', 3, 'austeilen'],
    ['Was macht der Dummy?', 'Der Dummy legt seine Karten offen auf den Tisch und hat Pause. Sein Partner spielt mit beiden Bl\u00e4ttern. Dummy sein ist wichtig, nicht dumm!', '', 9, 'miniBridge'],
    ['Wer ist der Alleinspieler?', 'Er spielt f\u00fcr sein Team. Er sucht die Karten aus seiner Hand aus und sagt auch, welche Karte der Dummy legt.', '', 9, 'miniBridge'],
    ['Was sind faire Spieler?', 'Sie verraten nichts \u00fcber ihre Karten. Kein Seufzen, kein Zwinkern. Und am Ende sagen sie \u201eDanke f\u00fcr das Spiel\u201c.', '', 16, '']]],
  ['Bieten', 'marie', [
    ['Was ist ein Gebot?', 'Mit einem Gebot versprichst du Stiche. Rechne die Zahl plus 6. Bei 1 Coeur wollt ihr also 7 Stiche machen, und Coeur ist Trumpf.', '', 12, 'gebotHoeher'],
    ['Welche Farbe ist beim Bieten h\u00f6her?', 'Von unten nach oben: Treff, Karo, Coeur, Pik und ganz oben Sans Atout. Jedes neue Gebot muss h\u00f6her sein als das letzte.', 'C14 D14 H14 S14', 12, 'gebotHoeher'],
    ['Wann darf ich er\u00f6ffnen?', 'Mit 12 oder mehr Punkten f\u00e4ngst du an zu bieten. Hast du weniger, sagst du meistens Pass.', '', 13, 'eroeffnen'],
    ['Was ist ein Fit?', 'Du und dein Partner habt zusammen mindestens acht Karten einer Farbe. Das ist eine prima Trumpffarbe!', 'H14 H12 H9 H7 H4 H13 H8 H2', 14, 'antwort'],
    ['Was ist ein Vollspiel?', 'Ein gro\u00dfes Ziel mit vielen Extrapunkten: 9 Stiche ohne Trumpf, 10 Stiche mit Coeur oder Pik, 11 mit Treff oder Karo. Daf\u00fcr braucht ihr zusammen etwa 25 Punkte.', '', 10, 'trumpfSA'],
    ['Muss ich immer bieten?', 'Nein. Pass sagen ist v\u00f6llig in Ordnung. Schwache Karten hat jeder einmal.', '', 13, 'eroeffnen']]],
  ['Tricks f\u00fcr schlaue F\u00fcchse', 'marie', [
    ['Erst denken, dann spielen', 'Bevor du die erste Karte legst, z\u00e4hl deine sicheren Stiche. Fehlen noch welche? Dann \u00fcberleg, aus welcher Farbe sie kommen k\u00f6nnen.', '', 11, 'sicher'],
    ['Was ist ein sicherer Stich?', 'Ein Stich, den dir niemand wegnehmen kann. Das Ass ist sicher. Hast du auch den K\u00f6nig, sind es schon zwei.', 'S14 S13', 11, 'sicher'],
    ['Was ist ein Schnitt?', 'Du hast Ass und Dame, der K\u00f6nig fehlt. Spiel von der anderen Seite klein zu ihnen hin und leg die Dame. Sitzt der K\u00f6nig davor, gewinnt sie!', 'S14 S12', 15, 'schnitt'],
    ['Wann ziehe ich Trumpf?', 'Meistens sofort. Wenn die Gegner keinen Trumpf mehr haben, k\u00f6nnen sie dir deine sch\u00f6nen Asse nicht wegstechen.', 'S14 S13 S12', 19, 'trumpfZiehen'],
    ['Darf ich einen Stich verschenken?', 'Ja, und oft ist das schlau! Du gibst einen Stich ab, damit deine anderen Karten der Farbe gro\u00df werden.', 'D13 D12 D11', 17, 'laenge'],
    ['Wie merke ich mir die Karten?', 'Fang mit einer Farbe an. Es gibt immer 13. Zieh deine Karten und die vom Dummy ab, dann wei\u00dft du, wie viele den anderen fehlen.', '', 7, 'zaehlen']]],
  ['Wenn die anderen spielen', 'freddy', [
    ['Welche Karte lege ich zuerst?', 'Hast du zwei Figuren nebeneinander, zum Beispiel K\u00f6nig und Dame, dann leg die obere. Sonst nimm eine kleine Karte aus deiner l\u00e4ngsten Farbe.', 'H13 H12', 20, 'ausspiel'],
    ['Mein Partner gewinnt schon. Und jetzt?', 'Super! Leg eine kleine Karte. Du musst deinen Partner nicht \u00fcberholen.', '', 5, 'spielen'],
    ['Was mache ich als Zweiter?', 'Meistens klein legen. Dein Partner kommt ja noch dran und kann helfen.', '', 20, 'zweiterDritter'],
    ['Was mache ich als Dritter?', 'Hat dein Partner klein angefangen, leg eine hohe Karte. So hilfst du ihm, den Stich zu holen.', '', 20, 'zweiterDritter']]]
];
