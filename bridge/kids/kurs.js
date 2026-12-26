/* Erzeugt von kids-import.py, nicht von Hand \u00e4ndern */
(function () {
// Inhalte der 20 Lektionen (17\u201320: Themen aus dem DBV-Heft \u201eBridge for Kids\u201c, mit eigenen Texten und eigenen Bl\u00e4ttern). Sprecher: b = Brunton, f = Freddy, m = Marie, e = Elke.
// ex: \u00dcbungen der Lektion; kind verweist auf einen Baustein in app.js, n = Anzahl Runden.
window.STAGES = ['Die Karten kennenlernen', 'Stiche und Trumpf', 'Mini-Bridge', 'Die erste Reizung', 'Die ersten echten Partien', 'Bruntons Trickkiste'];

window.LESSONS = [
{ n: 1, stage: 1, title: 'Die Br\u00fccke im Wald', focus: 'gruppe', video: 'kids/lektion1.mp4', poster: 'kids/img/poster.webp',
  intro: 'Freddy hat ein Kartenspiel gefunden. Brunton zeigt den Freunden, wie man sich zu viert an den Bridgetisch setzt und warum Bridge Br\u00fccken zwischen Menschen baut.',
  story: [
    ['f', 'Brunton! Brunton! Ich hab ein Kartenspiel gefunden! Aber was macht man damit?'],
    ['b', 'Oh, das ist perfekt f\u00fcr Bridge. Und wei\u00dft du was? Bridge hei\u00dft auf Englisch Br\u00fccke.'],
    ['b', 'Mit einer echten Br\u00fccke hat das Spiel aber wenig zu tun. Bridge baut Br\u00fccken zwischen Menschen! Man spielt immer mit einem Partner, man sitzt mit Freunden am Tisch, und oft findet man dabei neue Freunde. Das ist die sch\u00f6nste Br\u00fccke von allen.'],
    ['m', 'Karten? Ich bin dabei!'],
    ['e', 'F\u00fcr Bridge braucht man genau vier Spieler. Wie gut, dass wir vier sind.'],
    ['b', 'Jeder Platz hat einen Namen wie auf dem Kompass: Nord, Ost, S\u00fcd und West. Ich sitze im S\u00fcden.'],
    ['f', 'Und ich setz mich neben dich!'],
    ['b', 'Nein, Freddy. Du bist mein Partner, und Partner sitzen sich gegen\u00fcber. Also sitzt du im Norden. Marie setzt sich nach Westen, und Elke nach Osten.'],
    ['b', 'Bridge ist ein Teamspiel. Freddy und ich spielen zusammen gegen Marie und Elke. Was ein Team gewinnt, geh\u00f6rt beiden.'],
    ['m', 'Dann passt mal gut auf eure N\u00fcsse auf!']],
  learn: ['Bridge spielt man zu viert, in zwei Teams.', 'Die Pl\u00e4tze hei\u00dfen Nord, Ost, S\u00fcd und West.', 'Partner sitzen sich gegen\u00fcber. Wer dir gegen\u00fcbersitzt, spielt mit dir zusammen.', 'Bridge hei\u00dft auf Englisch Br\u00fccke. Das Spiel baut Br\u00fccken zwischen Menschen.'],
  merk: 'Vier Freunde, ein Tisch, und Partner sitzen sich gegen\u00fcber.',
  home: 'Such dir drei Mitspieler aus deiner Familie. Leg Zettel mit N, O, S und W an die vier Tischseiten und setz alle richtig hin.',
  ex: [
    { kind: 'partner', t: 'Wer spielt zusammen?', n: 6 },
    { kind: 'seats', t: 'Partner an den Tisch', n: 3 },
    { kind: 'kompass', t: 'Kompass-R\u00e4tsel', n: 5 },
    { kind: 'stimmt', t: 'Stimmt das?', items: [
      ['Bridge spielt man zu dritt.', 0, 'Bridge spielt man zu viert, in zwei Teams.'],
      ['Partner sitzen nebeneinander.', 0, 'Partner sitzen sich gegen\u00fcber. So k\u00f6nnen sie gut zusammenspielen.'],
      ['Bridge hei\u00dft auf Deutsch Br\u00fccke.', 1, 'Genau, Bridge ist das englische Wort f\u00fcr Br\u00fccke.'],
      ['Bridge baut Br\u00fccken zwischen Menschen.', 1, 'Ja! Man spielt immer mit einem Partner und sitzt mit Freunden am Tisch.'],
      ['Nord und S\u00fcd sind ein Team.', 1, 'Ja, Nord und S\u00fcd spielen zusammen, Ost und West auch.'],
      ['Jeder spielt nur f\u00fcr sich allein.', 0, 'Bridge ist ein Teamspiel. Was ein Team gewinnt, geh\u00f6rt beiden.']] }
  ] },

{ n: 2, stage: 1, title: '52 Karten, vier Familien', focus: 'brunton', video: 'kids/lektion2.mp4', poster: 'kids/img/poster2.webp',
  intro: 'Brunton stellt die vier Kartenfamilien vor und zeigt, welche Karte die st\u00e4rkste ist.',
  story: [
    ['b', 'Schaut mal: Ein Kartenspiel hat 52 Karten. Sie geh\u00f6ren zu vier Familien, die hei\u00dfen beim Bridge Farben.'],
    ['f', 'Wie bei uns? B\u00e4ren, Biber, F\u00fcchse und Eichh\u00f6rnchen?'],
    ['b', 'Fast! Die Farben hei\u00dfen Treff \u2663, Karo \u2666, Coeur \u2665 und Pik \u2660. Jede Farbe hat 13 Karten.'],
    ['m', 'Und welche Farbe ist die st\u00e4rkste?'],
    ['b', 'Pik ist die h\u00f6chste, dann kommen Coeur und Karo, und Treff ist die kleinste. Klein f\u00e4ngt der Klee an, ganz oben steht der Spaten.'],
    ['f', 'Also zwei Farben oben und zwei unten?'],
    ['b', 'Genau! Pik und Coeur hei\u00dfen Oberfarben. Karo und Treff hei\u00dfen Unterfarben.'],
    ['e', 'In jeder Farbe gibt es eine Reihenfolge: 2, 3, 4 bis 10, dann Bube, Dame, K\u00f6nig und ganz oben das Ass.'],
    ['b', 'Beim Sortieren legt ihr jede Farbe zusammen: erst Pik, dann Coeur, dann Karo und ganz rechts Treff. Und jede Farbe von hoch nach niedrig.']],
  learn: ['Ein Spiel hat 52 Karten: vier Farben mit je 13 Karten.', 'Die Farben von klein nach gro\u00df: Treff \u2663, Karo \u2666, Coeur \u2665, Pik \u2660.', 'Pik \u2660 und Coeur \u2665 sind die Oberfarben. Karo \u2666 und Treff \u2663 sind die Unterfarben.', 'In jeder Farbe: 2 bis 10, Bube, Dame, K\u00f6nig, Ass.', 'Ass, K\u00f6nig, Dame und Bube hei\u00dfen Figuren.', 'Coeur ist Franz\u00f6sisch und hei\u00dft Herz. Man spricht es \u201eK\u00f6r\u201c.'],
  merk: 'Ass schl\u00e4gt K\u00f6nig, K\u00f6nig schl\u00e4gt Dame, und die Zwei schl\u00e4gt niemanden.',
  home: 'Gib dir 13 Karten und sortiere sie so schnell du kannst. Lass jemanden die Zeit stoppen und versuch, beim zweiten Mal schneller zu sein.',
  ex: [
    { kind: 'farbe', t: 'Welche Farbe ist h\u00f6her?', n: 5 },
    { kind: 'oberUnter', t: 'Oberfarbe oder Unterfarbe?', n: 6 },
    { kind: 'karte', t: 'Welche Karte ist h\u00f6her?', n: 6 },
    { kind: 'figur', t: 'Figuren finden', n: 4 },
    { kind: 'sort', t: 'Karten sortieren', n: 4 }
  ] },

{ n: 3, stage: 1, title: 'Wer sitzt wo?', focus: 'freddy', video: 'kids/lektion3.mp4', poster: 'kids/img/poster3.webp',
  intro: 'Freddy will alles richtig machen: die Pl\u00e4tze am Tisch, mischen und geben.',
  story: [
    ['f', 'Ich wei\u00df noch alles! Brunton sitzt im S\u00fcden und ich im Norden.'],
    ['b', 'Sehr gut. Bevor wir spielen, wird gemischt und gegeben.'],
    ['e', 'Der Geber verteilt die Karten einzeln, immer im Uhrzeigersinn. Die erste Karte bekommt der Spieler links vom Geber.'],
    ['m', 'Im Uhrzeigersinn hei\u00dft: Nord, Ost, S\u00fcd, West und dann wieder Nord.'],
    ['f', 'Und wie lange gebe ich?'],
    ['b', 'Bis alle Karten verteilt sind. Dann hat jeder genau 13 Karten.']],
  learn: ['Die Pl\u00e4tze hei\u00dfen Nord, Ost, S\u00fcd und West.', 'Wer wo sitzt, kann bei jedem Spiel anders sein. Partner sitzen sich immer gegen\u00fcber.', 'Gegeben wird im Uhrzeigersinn: Nord, Ost, S\u00fcd, West.', 'Die erste Karte bekommt der Spieler links vom Geber.', 'Jeder bekommt 13 Karten.'],
  merk: 'Im Uhrzeigersinn geht es rund: Nord, Ost, S\u00fcd und West.',
  home: 'Gib in deiner Familie einmal richtig: mischen, abheben lassen und im Uhrzeigersinn verteilen, bis jeder 13 Karten hat. Z\u00e4hlt nach!',
  ex: [
    { kind: 'austeilen', t: 'Karten austeilen', n: 2 },
    { kind: 'geben', t: 'Rund um den Tisch', n: 5 },
    { kind: 'kompass', t: 'Links und rechts', n: 5, lr: true },
    { kind: 'seats', t: 'Neue Sitzordnung', n: 2, hard: true }
  ] },

{ n: 4, stage: 2, title: 'Der erste Stich', focus: 'brunton', video: 'kids/lektion4.mp4', poster: 'kids/img/poster4.webp',
  intro: 'Jetzt wird gespielt. Brunton erkl\u00e4rt, was ein Stich ist und welche Karte ihn gewinnt.',
  story: [
    ['b', 'Einer spielt eine Karte aus, dann legt jeder im Uhrzeigersinn eine Karte dazu. Diese vier Karten hei\u00dfen Stich.'],
    ['f', 'Und wer bekommt den Stich?'],
    ['b', 'Die h\u00f6chste Karte in der ausgespielten Farbe gewinnt.'],
    ['f', 'Ich hab aber das Pik-Ass, und Coeur wurde ausgespielt!'],
    ['b', 'Dann z\u00e4hlt dein Pik-Ass nicht. Nur die ausgespielte Farbe kann gewinnen. Und wenn du Coeur hast, musst du Coeur legen.'],
    ['m', 'Wer den Stich gewinnt, spielt als N\u00e4chstes aus.'],
    ['e', 'Die Stiche von Partnern z\u00e4hlen zusammen. Von 13 Stichen gewinnt, wer 7 oder mehr hat.']],
  learn: ['Ein Stich besteht aus vier Karten, eine von jedem Spieler.', 'Wer die ausgespielte Farbe hat, muss sie legen. Das hei\u00dft bedienen.', 'Die h\u00f6chste Karte der ausgespielten Farbe gewinnt.', 'Wer den Stich gewinnt, spielt als N\u00e4chstes aus.', 'Am Tisch beh\u00e4lt jeder seine Karte: Einen gewonnenen Stich legst du hochkant vor dich, einen verlorenen quer. So sieht jeder, wie es steht.'],
  merk: 'Hast du die Farbe, musst du sie zeigen.',
  home: 'Spielt zu viert mit offenen Karten ein paar Stiche. Vor jedem Stich ruft jemand: Wer gewinnt ihn?',
  ex: [
    { kind: 'stich', t: 'Wer gewinnt den Stich?', n: 6 },
    { kind: 'werAus', t: 'Wer spielt aus?', n: 5 },
    { kind: 'stimmt', t: 'Stimmt das?', items: [
      ['Ein Stich hat vier Karten.', 1, 'Richtig, jeder Spieler legt eine Karte.'],
      ['Die h\u00f6chste Karte gewinnt immer, egal in welcher Farbe.', 0, 'Nur die ausgespielte Farbe kann gewinnen, solange es keinen Trumpf gibt.'],
      ['Wer den Stich gewinnt, spielt als N\u00e4chstes aus.', 1, 'Genau so geht es weiter.'],
      ['Wenn ich die ausgespielte Farbe habe, darf ich trotzdem eine andere legen.', 0, 'Hast du die Farbe, musst du sie zeigen.'],
      ['Die Stiche von Nord und S\u00fcd z\u00e4hlen zusammen.', 1, 'Ja, Partner gewinnen gemeinsam.'],
      ['Einen gewonnenen Stich legst du hochkant vor dich hin.', 1, 'Genau, und einen verlorenen quer. So kannst du am Ende leicht z\u00e4hlen.']] },
    { kind: 'play', t: 'Spiel mit: 5 Stiche', cards: 5 }
  ] },

{ n: 5, stage: 2, title: 'Freddy kann nicht bedienen', focus: 'freddy', video: 'kids/lektion5.mp4', poster: 'kids/img/poster5.webp',
  intro: 'Freddy hat die ausgespielte Farbe nicht. Was darf er jetzt legen, und was ist klug?',
  story: [
    ['f', 'Oh nein, Karo wurde ausgespielt, und ich habe gar kein Karo!'],
    ['b', 'Das ist nicht schlimm. Wenn du nicht bedienen kannst, darfst du jede andere Karte legen. Das hei\u00dft abwerfen.'],
    ['f', 'Dann werf ich mein Ass ab!'],
    ['m', 'Lieber nicht, Freddy. Eine abgeworfene Karte gewinnt den Stich nicht. Wirf eine kleine Karte ab und heb dir das Ass auf.'],
    ['b', 'Noch ein Tipp: Wenn dein Partner den Stich schon gewinnt, leg eine kleine Karte. Sonst nimmst du ihm den Stich weg.'],
    ['e', 'Zwei hohe Karten f\u00fcr einen einzigen Stich sind Verschwendung.']],
  learn: ['Wer bedienen kann, muss bedienen.', 'Wer nicht bedienen kann, darf abwerfen.', 'Eine abgeworfene Karte gewinnt keinen Stich.', 'Gewinnt dein Partner schon, legst du eine kleine Karte.'],
  merk: 'Kannst du nicht bedienen, wirf eine kleine Karte ab.',
  home: 'Spielt ein Stichspiel. Wer nicht bedienen kann, sagt laut: Ich werfe ab!',
  ex: [
    { kind: 'spielen', t: 'Welche Karte darfst du legen?', n: 6 },
    { kind: 'partnerStich', t: 'Partner gewinnt schon', n: 5 },
    { kind: 'play', t: 'Spiel mit: 7 Stiche', cards: 7 }
  ] },

{ n: 6, stage: 2, title: 'Die Superfarbe', focus: 'marie', video: 'kids/lektion6.mp4', poster: 'kids/img/poster6.webp',
  intro: 'Marie hat eine Idee: Eine Farbe wird zur Superfarbe. Beim Bridge hei\u00dft sie Trumpf.',
  story: [
    ['m', 'Ich hab eine Idee: Wir machen eine Farbe zur Superfarbe!'],
    ['b', 'Die hei\u00dft beim Bridge Trumpf. Ein Trumpf schl\u00e4gt jede Karte aus einer anderen Farbe.'],
    ['f', 'Auch ein Ass?'],
    ['m', 'Ja! Die kleinste Trumpf-Zwei schl\u00e4gt das gr\u00f6\u00dfte Ass, wenn man nicht bedienen kann.'],
    ['b', 'Aber Achtung: Hast du die ausgespielte Farbe, musst du zuerst bedienen. Nur wenn sie dir fehlt, darfst du stechen.'],
    ['e', 'Legen zwei Spieler Trumpf, gewinnt der h\u00f6here Trumpf.']],
  learn: ['Trumpf ist die Superfarbe.', 'Jeder Trumpf schl\u00e4gt jede Karte einer anderen Farbe.', 'Stechen darfst du nur, wenn du nicht bedienen kannst.', 'Bei zwei Tr\u00fcmpfen gewinnt der h\u00f6here.', 'Stechen ist erlaubt, aber keine Pflicht. Du darfst auch abwerfen.'],
  merk: 'Erst bedienen, dann stechen, dann abwerfen.',
  home: 'Spielt mit einer ausgelosten Trumpffarbe. Wer sticht, ruft: Super!',
  ex: [
    { kind: 'stich', t: 'Wer gewinnt mit Trumpf?', n: 6, trump: true },
    { kind: 'darfStechen', t: 'Darfst du stechen?', n: 5 },
    { kind: 'play', t: 'Spiel mit Trumpf', cards: 7, trump: true }
  ] },

{ n: 7, stage: 2, title: 'Elke z\u00e4hlt N\u00fcsse', focus: 'elke', video: 'kids/lektion7.mp4', poster: 'kids/img/poster7.webp',
  intro: 'Elke merkt sich jede versteckte Nuss. Genauso z\u00e4hlt sie beim Spielen die Karten mit.',
  story: [
    ['e', 'Im Herbst verstecke ich meine N\u00fcsse, und im Winter wei\u00df ich genau, wo jede liegt. Genauso z\u00e4hle ich Karten.'],
    ['b', 'Jede Farbe hat 13 Karten. Wenn du mitz\u00e4hlst, wei\u00dft du, wie viele noch drau\u00dfen sind.'],
    ['f', 'Wie soll ich mir das alles merken?'],
    ['e', 'Ganz einfach: 13 minus meine Karten minus die schon gespielten. Der Rest ist noch bei den anderen.'],
    ['m', 'Und ich passe auf die hohen Karten auf. Ist das Ass schon weg, ist mein K\u00f6nig der Chef!']],
  learn: ['Jede Farbe hat 13 Karten.', 'So rechnest du: 13 minus deine Karten minus die gespielten Karten. Der Rest ist noch drau\u00dfen.', 'Merk dir, welche hohen Karten schon gespielt sind.'],
  merk: 'Wer mitz\u00e4hlt, wird nie \u00fcberrascht.',
  home: 'Spielt ein Stichspiel und z\u00e4hlt eine Farbe mit. Nach jedem Stich fragt einer: Wie viele sind noch drau\u00dfen?',
  ex: [
    { kind: 'zaehlen', t: 'Wie viele sind noch drau\u00dfen?', n: 6 },
    { kind: 'hoheKarte', t: 'Welche hohe Karte fehlt?', n: 5 },
    { kind: 'play', t: 'Spiel mit und z\u00e4hl mit', cards: 9 }
  ] },

{ n: 8, stage: 3, title: 'Wie viel ist ein K\u00f6nig wert?', focus: 'brunton', video: 'kids/lektion8.mp4', poster: 'kids/img/poster8.webp',
  intro: 'Die hohen Karten bekommen Punkte. Damit wei\u00dft du sofort, wie gut dein Blatt ist.',
  story: [
    ['b', 'Ab heute bekommen die Figuren Punkte. Das Ass ist der Chef und z\u00e4hlt 4 Punkte.'],
    ['f', 'Und der K\u00f6nig?'],
    ['b', 'Der K\u00f6nig ist der Vize-Chef und z\u00e4hlt 3, die kluge Dame 2 und der kleine Bube 1 Punkt.'],
    ['e', 'Im ganzen Spiel gibt es 40 Punkte. Im Durchschnitt hat jeder 10.'],
    ['m', 'Wer mehr als 10 Punkte hat, hat ein gutes Blatt!']],
  learn: ['Ass 4, K\u00f6nig 3, Dame 2, Bube 1 Punkt.', 'Im ganzen Spiel gibt es 40 Punkte.', 'Wenn alle gleich viele h\u00e4tten, w\u00e4ren das 10 Punkte f\u00fcr jeden.'],
  merk: 'Ass vier, K\u00f6nig drei, Dame zwei, Bube eins dabei.',
  home: 'Gebt Karten und z\u00e4hlt alle eure Punkte. Zusammen m\u00fcssen es immer 40 sein!',
  ex: [
    { kind: 'wert', t: 'Wie viel ist die Karte wert?', n: 5 },
    { kind: 'hcp', t: 'Punkte z\u00e4hlen', n: 6 },
    { kind: 'rest', t: 'Wie viele haben die anderen?', n: 5 }
  ] },

{ n: 9, stage: 3, title: 'Der Tisch zeigt seine Karten', focus: 'marie', video: 'kids/lektion9.mp4', poster: 'kids/img/poster9.webp',
  intro: 'Mini-Bridge: Alle sagen ihre Punkte an, und das st\u00e4rkere Paar spielt.',
  story: [
    ['b', 'Jetzt spielen wir Mini-Bridge. Jeder z\u00e4hlt seine Punkte und sagt sie laut an.'],
    ['m', 'Ich hab 14!'],
    ['b', 'Das Paar mit mehr Punkten spielt. Wer in diesem Paar mehr Punkte hat, wird Alleinspieler.'],
    ['f', 'Und der Partner?'],
    ['b', 'Der Partner legt seine Karten offen auf den Tisch und hei\u00dft Dummy. Der Alleinspieler spielt mit beiden Bl\u00e4ttern.'],
    ['e', 'Ausspielen darf der Gegner links vom Alleinspieler. Erst danach wird der Dummy aufgedeckt.']],
  learn: ['Jeder sagt seine Punkte an.', 'Das Paar mit mehr Punkten spielt.', 'Wer im Paar mehr Punkte hat, wird Alleinspieler.', 'Der Partner wird Dummy und legt die Karten offen hin. Auf Deutsch sagt man auch: der Tisch.', 'Der Gegner links vom Alleinspieler spielt aus.'],
  merk: 'Mehr Punkte spielen, der Partner wird Tisch.',
  home: 'Spielt eine Runde Mini-Bridge: Punkte ansagen, Alleinspieler bestimmen, Dummy hinlegen.',
  ex: [
    { kind: 'miniBridge', t: 'Wer spielt?', n: 6 },
    { kind: 'play', t: 'Mini-Bridge spielen', cards: 13, mini: 1 }
  ] },

{ n: 10, stage: 3, title: 'Acht Karten und 25 Punkte', focus: 'brunton', video: 'kids/lektion10.mp4', poster: 'kids/img/poster10.webp',
  intro: 'Der Alleinspieler entscheidet: Gibt es Trumpf, und reicht es f\u00fcr ein Vollspiel?',
  story: [
    ['b', 'Der Alleinspieler muss zwei Dinge entscheiden. Erstens: Gibt es Trumpf?'],
    ['f', 'Wie finde ich das heraus?'],
    ['b', 'Z\u00e4hl in jeder Farbe deine Karten und die vom Dummy zusammen. Sind es acht oder mehr, wird diese Farbe Trumpf. Sonst spielt ihr Sans Atout, also ohne Trumpf.'],
    ['e', 'Zweitens: Teilspiel oder Vollspiel? Habt ihr zusammen 25 Punkte oder mehr, spielt ihr Vollspiel.'],
    ['m', 'Vollspiel hei\u00dft: 9 Stiche in Sans Atout, 10 in Pik oder Coeur, 11 in Karo oder Treff. Sonst reicht ein Teilspiel.']],
  learn: ['Acht Karten zusammen in einer Farbe: Trumpf.', 'Keine acht Karten: Sans Atout, kurz SA. Das ist Franz\u00f6sisch und hei\u00dft \u201eohne Trumpf\u201c.', 'Ab 25 Punkten zusammen: Vollspiel.', 'Vollspiel: 9 Stiche in SA, 10 in einer Oberfarbe (\u2660/\u2665), 11 in einer Unterfarbe (\u2666/\u2663).', 'Bruntons Punkte-Leiter: 20 Punkte reichen meistens f\u00fcr 7 Stiche. Je 2 bis 3 Punkte mehr bringen einen Stich mehr. Mit Trumpf geht oft noch einer mehr.'],
  merk: 'Acht Karten zusammen machen Trumpf, f\u00fcnfundzwanzig Punkte machen Vollspiel.',
  home: 'Legt bei einer Runde Mini-Bridge die zwei Bl\u00e4tter eines Teams offen hin und entscheidet gemeinsam: Trumpf oder Sans Atout?',
  ex: [
    { kind: 'trumpfSA', t: 'Trumpf oder Sans Atout?', n: 6 },
    { kind: 'vollspiel', t: 'Teilspiel oder Vollspiel?', n: 5 },
    { kind: 'stichzahl', t: 'Wie viele Stiche?', n: 5 },
    { kind: 'punkteStiche', t: 'Die Punkte-Leiter', n: 5 },
    { kind: 'play', t: 'Mini-Bridge mit Trumpf', cards: 13, mini: 2 }
  ] },

{ n: 11, stage: 3, title: 'Maries Stichplan', focus: 'marie', video: 'kids/lektion11.mp4', poster: 'kids/img/poster11.webp',
  intro: 'Bevor Marie die erste Karte spielt, z\u00e4hlt sie ihre sicheren Stiche.',
  story: [
    ['m', 'Bevor ich die erste Karte spiele, mache ich einen Plan.'],
    ['b', 'Gute Idee. Z\u00e4hl zuerst die sicheren Stiche: hohe Karten, die sofort gewinnen.'],
    ['m', 'Ass, K\u00f6nig und Dame in einer Farbe ohne L\u00fccke sind drei sichere Stiche.'],
    ['f', 'Und wenn ich Ass und Dame habe, aber keinen K\u00f6nig?'],
    ['m', 'Dann ist nur das Ass sicher. Der K\u00f6nig ist ja noch drau\u00dfen.'],
    ['e', 'Und denk an die L\u00e4nge: In einer Farbe gibt es nie mehr Stiche, als die l\u00e4ngere Hand Karten hat.']],
  learn: ['Sichere Stiche sind hohe Karten ohne L\u00fccke von oben.', 'Fehlt eine Karte dazwischen, h\u00f6rt das Z\u00e4hlen dort auf.', 'Nie mehr Stiche als Karten in der l\u00e4ngeren Hand.'],
  merk: 'Erst z\u00e4hlen, dann spielen.',
  home: 'Schreib beim n\u00e4chsten Spiel vor dem ersten Stich auf, wie viele Stiche du erwartest. Hattest du recht?',
  ex: [
    { kind: 'sicher', t: 'Sichere Stiche z\u00e4hlen', n: 8 },
    { kind: 'play', t: 'Mini-Bridge mit Plan', cards: 13, mini: 2 }
  ] },

{ n: 12, stage: 4, title: 'Die Bietbox', focus: 'freddy', video: 'kids/lektion12.mp4', poster: 'kids/img/poster12.webp',
  intro: 'Statt Punkte anzusagen, wird jetzt geboten. Freddy entdeckt die Bietbox.',
  story: [
    ['f', 'Was ist das f\u00fcr eine Kiste mit lauter K\u00e4rtchen?'],
    ['b', 'Das ist die Bietbox. Ein Gebot sagt, wie viele Stiche dein Team machen will und welche Farbe Trumpf sein soll.'],
    ['m', 'Bei 1\u2665 will mein Team 7 Stiche mit Coeur als Trumpf. Man rechnet immer: Zahl plus sechs.'],
    ['b', 'Die Gebote sind wie eine Leiter: 1\u2663, 1\u2666, 1\u2665, 1\u2660, 1SA, dann 2\u2663 und so weiter. Jedes neue Gebot muss h\u00f6her sein.'],
    ['e', 'Wer nicht bieten will, sagt Pass. Nach drei Pass hintereinander ist die Reizung vorbei.']],
  learn: ['Ein Gebot ist eine Zahl und eine Farbe oder SA.', 'Zahl plus 6 ergibt die Stiche, die man verspricht.', 'Die Leiter: \u2663 < \u2666 < \u2665 < \u2660 < SA, dann die n\u00e4chste Stufe.', 'Pass ist immer erlaubt. Drei Pass beenden die Reizung.'],
  merk: 'Zahl plus sechs ist dein Ziel.',
  home: 'Bastle aus Papier eine eigene Bietbox: 35 K\u00e4rtchen von 1\u2663 bis 7SA und eine gr\u00fcne Pass-Karte.',
  ex: [
    { kind: 'gebotHoeher', t: 'Welches Gebot ist h\u00f6her?', n: 6 },
    { kind: 'naechstes', t: 'Das n\u00e4chste Gebot', n: 5 },
    { kind: 'gebotStiche', t: 'Wie viele Stiche?', n: 5 }
  ] },

{ n: 13, stage: 4, title: 'Wer f\u00e4ngt an?', focus: 'brunton', video: 'kids/lektion13.mp4', poster: 'kids/img/poster13.webp',
  intro: 'Ab 12 Punkten darfst du er\u00f6ffnen. Brunton zeigt, welches Gebot passt.',
  story: [
    ['b', 'Wer zuerst ein Gebot abgibt, er\u00f6ffnet. Er\u00f6ffnen darfst du ab 12 Punkten. Mit weniger sagst du Pass.'],
    ['f', 'Und was biete ich?'],
    ['b', 'Hast du 15 bis 17 Punkte und ein gleichm\u00e4\u00dfiges Blatt, er\u00f6ffnest du 1SA.'],
    ['m', 'Hast du f\u00fcnf oder mehr Pik oder Coeur, er\u00f6ffnest du in dieser Farbe. Sind beide gleich lang, nimmst du Pik.'],
    ['e', 'Sonst er\u00f6ffnest du in der l\u00e4ngeren Unterfarbe, Karo oder Treff. Bei je vier nimmst du Karo, bei je drei Treff.'],
    ['b', 'Und denkt dran: Warten ist auch Bridge.']],
  learn: ['Unter 12 Punkten: Pass.', '15 bis 17 Punkte und gleichm\u00e4\u00dfig: 1SA.', 'F\u00fcnf Karten in einer Oberfarbe (Pik oder Coeur): 1\u2660 oder 1\u2665.', 'Sonst die l\u00e4ngere Unterfarbe (Karo oder Treff): 1\u2666 oder 1\u2663.'],
  merk: 'Zw\u00f6lf Punkte, dann geht es los.',
  home: 'Gebt Karten. Jeder z\u00e4hlt seine Punkte und sagt, was er er\u00f6ffnen w\u00fcrde. Die anderen pr\u00fcfen nach.',
  ex: [
    { kind: 'darfEroeffnen', t: 'Darfst du er\u00f6ffnen?', n: 5 },
    { kind: 'eroeffnen', t: 'Was er\u00f6ffnest du?', n: 8 }
  ] },

{ n: 14, stage: 4, title: 'Fit gefunden!', focus: 'elke', video: 'kids/lektion14.mp4', poster: 'kids/img/poster14.webp',
  intro: 'Brunton hat er\u00f6ffnet. Jetzt antworten Freddy und Elke und suchen den Fit.',
  story: [
    ['f', 'Brunton hat 1\u2665 er\u00f6ffnet. Was sage ich jetzt?'],
    ['e', 'Z\u00e4hl zuerst deine Punkte. Unter 6 Punkten sagst du Pass.'],
    ['b', 'Hast du drei oder mehr Karten in meiner Farbe, haben wir zusammen mindestens acht. Das ist ein Fit!'],
    ['e', 'Mit Fit hebst du: mit 6 bis 10 Punkten auf 2, mit 11 oder 12 auf 3, mit 13 oder mehr gleich auf 4. Das ist Vollspiel.'],
    ['f', 'Und ohne Fit?'],
    ['b', 'Mit einer eigenen Vierer-Farbe nennst du sie auf der Einer-Stufe. Sonst sagst du mit 6 bis 10 Punkten 1SA.'],
    ['m', 'Und auf 1SA vom Partner: bis 8 Punkte Pass, mit genau 9 Punkten 2SA, ab 10 Punkten 3SA.']],
  learn: ['Unter 6 Punkten: Pass.', 'Drei Karten in Partners Oberfarbe: Fit, also heben.', '6\u201310 Punkte heben auf 2, 11\u201312 auf 3, ab 13 auf 4.', 'Kein Fit, keine neue Farbe, 6\u201310 Punkte: 1SA.', 'Auf 1SA: bis 8 Pass, genau 9 = 2SA, ab 10 = 3SA.'],
  merk: 'Fit und f\u00fcnfundzwanzig, dann geht es ins Vollspiel.',
  home: 'Einer er\u00f6ffnet 1\u2665, 1\u2660 oder 1SA, der Partner sucht die richtige Antwort. Dann tauscht ihr.',
  ex: [
    { kind: 'fit', t: 'Habt ihr einen Fit?', n: 5 },
    { kind: 'antwort', t: 'Antwort auf 1\u2665 oder 1\u2660', n: 6 },
    { kind: 'antwortSA', t: 'Antwort auf 1SA', n: 5 }
  ] },

{ n: 15, stage: 5, title: 'Die versteckte Dame', focus: 'marie', video: 'kids/lektion15.mp4', poster: 'kids/img/poster15.webp',
  intro: 'Maries Lieblingstrick: der Schnitt. So macht auch die Dame einen Stich.',
  story: [
    ['m', 'Mein Lieblingstrick! Ich habe Ass und Dame, aber der K\u00f6nig fehlt.'],
    ['b', 'Spielst du erst das Ass und dann die Dame, frisst der K\u00f6nig deine Dame.'],
    ['m', 'Darum spiele ich eine kleine Karte auf Ass und Dame zu. Legt West klein, lege ich die Dame.'],
    ['e', 'Sitzt der K\u00f6nig bei West, gewinnt deine Dame. Sitzt er bei Ost, hast du Pech gehabt. Das ist der Schnitt.'],
    ['f', 'Dann klappt es ja nur jedes zweite Mal?'],
    ['m', 'Genau, und ohne Schnitt klappt es fast nie!']],
  learn: ['Ass und Dame mit L\u00fccke hei\u00dfen Gabel.', 'Spiel eine kleine Karte von der anderen Hand auf die Gabel zu.', 'Legt der Gegner klein, spielst du die Dame.', 'Sitzt der K\u00f6nig vor der Gabel, gewinnt die Dame.'],
  merk: 'Spiel immer auf die Gabel zu.',
  home: 'Legt die Karten offen hin: Ass und Dame bei Nord, den K\u00f6nig einmal bei West und einmal bei Ost. Spielt den Schnitt beide Male durch.',
  ex: [
    { kind: 'schnitt', t: 'Der Schnitt', n: 8 }
  ] },

{ n: 16, stage: 5, title: 'Das gro\u00dfe Turnier', focus: 'gruppe', video: 'kids/lektion16.mp4', poster: 'kids/img/poster16.webp',
  intro: 'Die vier Freunde spielen ihr erstes Turnier. Gez\u00e4hlt wird in Sternen.',
  story: [
    ['b', 'Ihr habt alles gelernt, was ihr f\u00fcr eure erste richtige Partie braucht. Zeit f\u00fcr ein Turnier!'],
    ['e', 'Beim Turnier spielen alle Tische dieselben Karten. So gewinnt, wer mit gleichen Karten am besten spielt.'],
    ['f', 'Und was gewinnt man?'],
    ['m', 'Sterne! Ein erf\u00fclltes Teilspiel bringt 1 Stern, ein Vollspiel 3 und ein Kleinschlemm mit 12 Stichen sogar 5.'],
    ['b', 'Fehlt euch ein Stich, bekommen die Gegner daf\u00fcr einen Stern. Ein \u00dcberstich gibt einen Extrapunkt auf dem Zettel.'],
    ['e', 'Und am Ende z\u00e4hlt vor allem, dass ihr zu viert Spa\u00df am Tisch hattet.']],
  learn: ['Beim Turnier spielen alle dieselben Karten.', 'Teilspiel erf\u00fcllt: 1 Stern. Vollspiel: 3 Sterne. Kleinschlemm: 5 Sterne.', 'Jeder fehlende Stich: 1 Stern f\u00fcr die Gegner.', 'Jeder \u00dcberstich: 1 Extrapunkt, kein Stern.'],
  merk: 'Vier Freunde, ein Tisch, und alle haben gewonnen.',
  home: 'Veranstaltet ein kleines Familienturnier mit vier bis sechs Spielen. Malt eine Sternetabelle dazu.',
  ex: [
    { kind: 'sterne', t: 'Wie viele Sterne?', n: 6 },
    { kind: 'play', t: 'Turnier-Partie', cards: 13, mini: 2, stars: 1 },
    { kind: 'abschluss', t: 'Gro\u00dfes Abschluss-Quiz', n: 12 }
  ] },
{ n: 17, stage: 6, title: 'Kleine Karten ganz gro\u00df', focus: 'brunton', video: 'kids/lektion17.mp4', poster: 'kids/img/poster17.webp',
  intro: 'Auch eine kleine Vier kann einen Stich gewinnen. Brunton zeigt, wie das mit einer langen Farbe geht.',
  story: [
    ['b', 'Schaut mal: Ich habe f\u00fcnf Karo, und mein Partner Freddy hat drei. Zusammen sind das acht.'],
    ['e', 'Dann haben Marie und ich nur f\u00fcnf Karo. 13 minus 8!'],
    ['b', 'Richtig gerechnet. Meistens hat einer von euch drei davon und der andere zwei.'],
    ['f', 'Wir spielen Ass, K\u00f6nig und Dame. Danach habt ihr kein Karo mehr!'],
    ['m', 'Und dann gewinnen sogar eure kleine Vier und eure kleine Drei. Die kann ja keiner mehr schlagen.'],
    ['e', 'Solche Stiche hei\u00dfen L\u00e4ngenstiche. Darum spielt man ohne Trumpf zuerst die l\u00e4ngste gemeinsame Farbe.']],
  learn: ['Z\u00e4hl in einer Farbe eure Karten zusammen. 13 minus eure Karten: So viele haben die Gegner.', 'Haben die Gegner keine Karte dieser Farbe mehr, gewinnt auch eure kleinste.', 'Solche Stiche hei\u00dfen L\u00e4ngenstiche.', 'Ohne Trumpf spielt ihr zuerst eure l\u00e4ngste gemeinsame Farbe.'],
  merk: 'Lange Farbe, viele Stiche.',
  home: 'Legt acht Karten einer Farbe offen auf zwei H\u00e4nde und gebt die anderen f\u00fcnf den Gegnern. Spielt die Farbe von oben und schaut, welche kleinen Karten am Ende gewinnen.',
  ex: [
    { kind: 'gegnerKarten', t: 'Wie viele haben die Gegner?', n: 5 },
    { kind: 'laenge', t: 'Kleine Karten ganz gro\u00df', n: 6 },
    { kind: 'play', t: 'Mini-Bridge ohne Trumpf', cards: 13, mini: 1 }
  ] },

{ n: 18, stage: 6, title: 'Der K\u00f6nig schleicht sich durch', focus: 'freddy', video: 'kids/lektion18.mp4', poster: 'kids/img/poster18.webp',
  intro: 'Freddy hat einen K\u00f6nig, aber das Ass haben die Gegner. Brunton zeigt, wie der K\u00f6nig trotzdem einen Stich macht.',
  story: [
    ['f', 'Ich habe den Pik-K\u00f6nig, aber das Ass haben die Gegner. Ich spiele ihn einfach aus!'],
    ['b', 'Halt, Freddy! Dann schnappt sich das Ass deinen K\u00f6nig sofort.'],
    ['f', 'Und was mache ich dann?'],
    ['b', 'Spiel eine kleine Karte von der anderen Hand zu deinem K\u00f6nig hin. Dann muss West zuerst legen.'],
    ['m', 'Legt West das Ass, legst du klein und beh\u00e4ltst den K\u00f6nig. Legt West klein, legst du den K\u00f6nig, und der gewinnt!'],
    ['e', 'Das klappt, wenn das Ass bei West sitzt, also vor dem K\u00f6nig. Sitzt es bei Ost, hast du Pech gehabt.'],
    ['f', 'Das ist ja fast wie Maries Schnitt!']],
  learn: ['Ein K\u00f6nig ohne Ass ist kein sicherer Stich.', 'Spiel eine kleine Karte von der anderen Hand zum K\u00f6nig hin.', 'Legt der Gegner davor das Ass, legst du klein. Legt er klein, legst du den K\u00f6nig.', 'Sitzt das Ass vor dem K\u00f6nig, macht dein K\u00f6nig einen Stich.'],
  merk: 'Spiel zu den hohen Karten hin, nicht von ihnen weg.',
  home: 'Legt bei Nord den K\u00f6nig und eine kleine Karte hin, bei S\u00fcd zwei kleine. Gebt das Ass einmal West und einmal Ost. Spielt beide Male klein von S\u00fcd zum K\u00f6nig.',
  ex: [
    { kind: 'zumKoenig', t: 'Zum K\u00f6nig hin spielen', n: 8 },
    { kind: 'play', t: 'Mini-Bridge: Probier es aus', cards: 13, mini: 2, ns: 1 }
  ] },

{ n: 19, stage: 6, title: 'Erst die Tr\u00fcmpfe holen', focus: 'marie', video: 'kids/lektion19.mp4', poster: 'kids/img/poster19.webp',
  intro: 'Marie spielt mit Trumpf. Bevor sie ihre hohen Karten ausspielt, holt sie den Gegnern die Tr\u00fcmpfe weg.',
  story: [
    ['m', 'Coeur ist Trumpf, und ich habe Ass und K\u00f6nig in Karo. Die spiele ich gleich aus!'],
    ['b', 'Vorsicht, Marie! Hat ein Gegner kein Karo mehr, sticht er dein Ass mit einem kleinen Trumpf.'],
    ['m', 'Oh! Dann hole ich mir zuerst ihre Tr\u00fcmpfe.'],
    ['e', 'Rechne mit: Ihr habt zusammen acht Coeur, also haben die Gegner f\u00fcnf. Spiel so lange Trumpf, bis sie keinen mehr haben.'],
    ['f', 'Ich habe nur ein einziges Treff. Ist das schlecht?'],
    ['b', 'Im Gegenteil! Ist dein Treff weg, kannst du die Treff der Gegner stechen.'],
    ['e', 'Darum z\u00e4hlt ihr mit einem Fit Extrapunkte: einen Punkt f\u00fcr eine Farbe mit zwei Karten, zwei f\u00fcr eine einzelne Karte und drei, wenn eine Farbe ganz fehlt.']],
  learn: ['Mit Trumpf holst du zuerst die Tr\u00fcmpfe der Gegner. Das hei\u00dft Trumpf ziehen.', 'Rechne: 13 minus eure Tr\u00fcmpfe. So viele haben die Gegner.', 'Danach kann niemand mehr deine hohen Karten stechen.', 'Kurze Farben sind mit Trumpf stark, weil du dort stechen kannst.', 'Mit Fit gibt es daf\u00fcr Extrapunkte: 2 Karten 1 Punkt, 1 Karte 2 Punkte, keine Karte 3 Punkte.'],
  merk: 'Erst Trumpf ziehen, dann die hohen Karten.',
  home: 'Spielt eine Runde Mini-Bridge mit Trumpf. Der Alleinspieler sagt nach jedem Trumpf-Stich laut, wie viele Tr\u00fcmpfe die Gegner noch haben.',
  ex: [
    { kind: 'trumpfZiehen', t: 'Tr\u00fcmpfe ziehen', n: 6 },
    { kind: 'kurzPunkte', t: 'Extrapunkte f\u00fcr kurze Farben', n: 6 },
    { kind: 'play', t: 'Mini-Bridge: Zieh die Tr\u00fcmpfe', cards: 13, mini: 2, ns: 1, fit: 1 }
  ] },

{ n: 20, stage: 6, title: 'Wir sind die Gegenspieler', focus: 'gruppe', video: 'kids/lektion20.mp4', poster: 'kids/img/poster20.webp',
  intro: 'Manchmal spielen die anderen. Dann seid ihr die Gegenspieler und schnappt ihnen Stiche weg.',
  story: [
    ['b', 'Heute spielen Marie und Elke. Freddy und ich sind die Gegenspieler und wollen ihnen m\u00f6glichst viele Stiche wegschnappen.'],
    ['f', 'Ich sitze links von Marie, also spiele ich aus. Aber welche Karte?'],
    ['e', 'Hast du zwei hohe Karten nebeneinander, zum Beispiel K\u00f6nig und Dame, dann spiel die obere aus.'],
    ['m', 'Sonst spielst du eine kleine Karte aus deiner l\u00e4ngsten Farbe.'],
    ['b', 'Bist du als Zweiter dran, leg meistens klein. Dein Partner kommt ja noch.'],
    ['e', 'Bist du als Dritter dran, leg hoch. So hilfst du deinem Partner.'],
    ['f', 'Zweiter klein, Dritter hoch. Dann schaffen die beiden ihr Spiel bestimmt nicht!']],
  learn: ['Spielen die anderen, seid ihr die Gegenspieler.', 'Beim Ausspiel: Von zwei hohen Nachbarn, zum Beispiel K\u00f6nig und Dame, spielst du die obere.', 'Sonst spielst du eine kleine Karte aus deiner l\u00e4ngsten Farbe.', 'Als Zweiter legst du meistens klein.', 'Als Dritter legst du hoch.'],
  merk: 'Zweiter klein, Dritter hoch.',
  home: 'Spielt Mini-Bridge und tauscht nach jedem Spiel die Pl\u00e4tze, damit jeder einmal Gegenspieler ist. Wer ausspielt, sagt dazu, warum er diese Karte nimmt.',
  ex: [
    { kind: 'ausspiel', t: 'Welche Karte spielst du aus?', n: 6 },
    { kind: 'zweiterDritter', t: 'Zweiter klein, Dritter hoch', n: 8 },
    { kind: 'play', t: 'Mini-Bridge als Gegenspieler', cards: 13, mini: 2, defend: 1 },
    { kind: 'meister', t: 'Meister-Quiz', n: 10 }
  ] }
];

})();
(function () {
// Spiel-Logik f\u00fcr die Stichspiele und Mini-Bridge: Regeln, Stichgewinner und die Computer-Mitspieler.
// Keine Anzeige hier, damit sich die Logik allein testen l\u00e4sst (siehe test/play.test.js).
(() => {
const CW = ['N', 'O', 'S', 'W'], OPP = { N: 'S', S: 'N', O: 'W', W: 'O' }, SUITS = ['S', 'H', 'D', 'C'];
const HCP = { 14: 4, 13: 3, 12: 2, 11: 1 };
const next = s => CW[(CW.indexOf(s) + 1) % 4];
const side = s => (s === 'N' || s === 'S') ? 'NS' : 'OW';
const rnd = n => Math.random() * n | 0;
const shuffle = a => { a = a.slice(); for (let i = a.length; i--;) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]] } return a };
const hcp = h => h.reduce((t, c) => t + (HCP[c.r] || 0), 0);
const len = (h, s) => h.filter(c => c.s === s).length;
const low = cs => cs.reduce((a, b) => b.r < a.r ? b : a), high = cs => cs.reduce((a, b) => b.r > a.r ? b : a);

// n Karten f\u00fcr jeden. Bei kurzen Spielen nur die hohen Karten: 5 Karten = 10 bis Ass, 7 Karten = 8 bis Ass.
function deal(n = 13) {
  const lo = 15 - n, d = shuffle(SUITS.flatMap(s => Array.from({ length: n }, (_, i) => ({ s, r: lo + i }))));
  return { N: d.slice(0, n), O: d.slice(n, 2 * n), S: d.slice(2 * n, 3 * n), W: d.slice(3 * n) };
}

function newGame({ hands, trump = null, leader, dummy = null, declarer = null }) {
  const total = hands.S.length;
  return { hands: { N: hands.N.slice(), O: hands.O.slice(), S: hands.S.slice(), W: hands.W.slice() }, trump, dummy, declarer, leader, turn: leader,
    trick: [], played: [], won: { NS: 0, OW: 0 }, tricks: 0, total, lo: 15 - total, dummyOpen: false, over: false, last: null };
}
// Welche Karten darf dieser Platz jetzt legen? Wer die ausgespielte Farbe hat, muss bedienen.
function legal(g, seat) {
  const h = g.hands[seat]; if (!g.trick.length) return h.slice();
  const f = h.filter(c => c.s === g.trick[0].card.s); return f.length ? f : h.slice();
}
// Schl\u00e4gt Karte a die Karte b, die bisher vorn liegt?
const beats = (a, b, trump) => a.s === b.s ? a.r > b.r : a.s === trump;
function winnerOf(trick, trump) { let w = trick[0]; for (const p of trick.slice(1)) if (beats(p.card, w.card, trump)) w = p; return w }

function play(g, seat, card) {
  if (seat !== g.turn) throw new Error('nicht am Zug: ' + seat);
  if (!legal(g, seat).some(c => c.s === card.s && c.r === card.r)) throw new Error('Karte nicht erlaubt');
  const h = g.hands[seat]; h.splice(h.findIndex(c => c.s === card.s && c.r === card.r), 1);
  g.trick.push({ seat, card }); g.played.push(card);
  if (g.dummy) g.dummyOpen = true;                       // nach dem ersten Ausspiel liegt der Dummy offen
  if (g.trick.length < 4) { g.turn = next(seat); return null }
  const w = winnerOf(g.trick, g.trump); g.won[side(w.seat)]++; g.tricks++;
  const res = { winner: w.seat, card: w.card, trick: g.trick, lead: g.trick[0].card.s, ruff: !!g.trump && w.card.s === g.trump && g.trick[0].card.s !== g.trump };
  g.last = res; g.trick = []; g.leader = g.turn = w.seat; g.over = g.tricks === g.total; return res;
}

// Der Computer w\u00e4hlt eine Karte f\u00fcr diesen Platz. Er sieht nur, was ein Spieler dort sehen darf:
// das eigene Blatt, den offenen Dummy und alle gespielten Karten. Liefert { card, why }.
function ai(g, seat) {
  const ctl = seat === g.dummy ? g.declarer : seat;       // die Karten des Dummys w\u00e4hlt der Alleinspieler
  const hand = g.hands[seat], lg = legal(g, seat), T = g.trump, partner = OPP[seat];
  const weDeclare = !!g.declarer && side(seat) === side(g.declarer);
  const sees = x => x === seat || x === ctl || (g.dummy === x && g.dummyOpen) || (weDeclare && !!g.dummy && x === partner);
  const seen = new Set(); g.played.forEach(c => seen.add(c.s + c.r)); CW.filter(sees).forEach(x => g.hands[x].forEach(c => seen.add(c.s + c.r)));
  const unk = s => { const a = []; for (let r = g.lo; r <= 14; r++) if (!seen.has(s + r)) a.push(r); return a };   // Karten in den verdeckten H\u00e4nden
  const boss = c => unk(c.s).every(r => r < c.r);
  const of = (h, s) => h.filter(c => c.s === s);
  const pHand = sees(partner) && partner !== seat ? g.hands[partner] : null;
  const touch = (c, pool) => { let x = c; for (; ;) { const n = pool.find(d => d.s === x.s && d.r === x.r - 1); if (!n) return x; x = n } };  // unterste von gleich hohen Karten

  if (!g.trick.length) {                                  // ---- ausspielen ----
    const tr = T ? of(hand, T) : [];
    if (tr.length && weDeclare && unk(T).length) {        // Tr\u00fcmpfe der Gegner ziehen
      const ours = tr.length + (pHand ? of(pHand, T).length : 0);
      if (ours > unk(T).length) {
        const top = high(tr), pt = pHand ? of(pHand, T) : [];
        const card = boss(top) || !pt.length || !boss(high(pt)) ? touch(top, tr) : low(tr);
        return { card, why: 'trumpf' };
      }
    }
    const bosses = hand.filter(c => c.s !== T && boss(c));
    if (bosses.length) {
      const s = SUITS.filter(x => bosses.some(c => c.s === x)).sort((a, b) => of(hand, b).length - of(hand, a).length)[0];
      return { card: high(of(bosses, s)), why: 'hoch' };
    }
    if (pHand) for (const s of SUITS) {                   // klein zum Partner, der die h\u00f6chste Karte hat
      const mine = of(hand, s), ps = of(pHand, s);
      if (s !== T && mine.length && ps.length && boss(high(ps))) return { card: low(mine), why: 'zumPartner' };
    }
    const suits = SUITS.filter(s => s !== T && of(hand, s).length).sort((a, b) => of(hand, b).length - of(hand, a).length);
    if (suits.length) {
      const cs = of(hand, suits[0]).sort((a, b) => b.r - a.r), seq = cs.length > 1 && cs[0].r >= 11 && cs[0].r - cs[1].r === 1;
      return { card: seq ? cs[0] : cs[cs.length - 1], why: seq ? 'folge' : 'lang' };
    }
    return { card: high(hand), why: 'trumpf' };
  }

  const ls = g.trick[0].card.s, w = winnerOf(g.trick, T), pos = g.trick.length, pWin = w.seat === partner;
  const after = []; for (let s = next(seat), i = pos + 1; i < 4; i++, s = next(s)) after.push(s);
  const oppAfter = after.filter(x => x !== partner);
  // Kann ein Gegner, der noch dran ist, diese Karte in der ausgespielten Farbe \u00fcberbieten?
  const threat = c => oppAfter.some(x => sees(x) ? g.hands[x].some(d => d.s === c.s && d.r > c.r) : unk(c.s).some(r => r > c.r));
  if (lg[0].s === ls) {                                   // ---- bedienen ----
    const wins = w.card.s === ls ? lg.filter(c => c.r > w.card.r) : [];
    if (pos === 3) return pWin ? { card: low(lg), why: 'partner' } : wins.length ? { card: low(wins), why: 'gewinn' } : { card: low(lg), why: 'klein' };
    if (pWin && (w.card.s !== ls || !threat(w.card))) return { card: low(lg), why: 'partner' };
    if (!wins.length) return { card: low(lg), why: 'klein' };
    const safe = wins.filter(c => !threat(c));
    if (pos === 2) return safe.length ? { card: low(safe), why: 'gewinn' } : { card: touch(high(wins), wins), why: 'dritte' };
    if (safe.length && (g.trick[0].card.r >= 10 || hand.length <= 3 || (T && low(safe).r === 14))) return { card: low(safe), why: 'gewinn' };
    return { card: low(lg), why: 'zweite' };
  }
  const tr = T && ls !== T ? of(hand, T) : [];            // ---- kann nicht bedienen ----
  const pSafe = pWin && (pos === 3 || w.card.s === T || !threat(w.card));
  if (tr.length && !pSafe) {
    const need = w.card.s === T ? tr.filter(c => c.r > w.card.r) : tr;
    if (need.length) return { card: low(need), why: 'stechen' };
  }
  const non = hand.filter(c => c.s !== T), pool = non.length ? non : hand, keep = pool.filter(c => !boss(c)), p2 = keep.length ? keep : pool;
  return { card: p2.slice().sort((a, b) => a.r - b.r || of(hand, b.s).length - of(hand, a.s).length)[0], why: tr.length && pSafe ? 'partner' : 'abwerfen' };
}

// Mini-Bridge: Karten geben und bestimmen, welches Paar spielt. Das Kind sitzt im S\u00fcden und ist nie Dummy.
function miniDeal(wantNS) {
  for (let i = 0; i < 5000; i++) {
    let h = deal(13); const p = x => hcp(h[x]);
    if (p('N') + p('S') === 20) continue;
    let ns = p('N') + p('S') > 20;
    if (wantNS !== undefined && ns !== wantNS) { h = { N: h.O, O: h.S, S: h.W, W: h.N }; ns = !ns }
    if (ns) { if (p('N') === p('S')) continue; if (p('N') > p('S')) h = { N: h.S, O: h.O, S: h.N, W: h.W } }
    else if (p('O') === p('W')) continue;
    const pts = { N: p('N'), O: p('O'), S: p('S'), W: p('W') };
    const declarer = ns ? 'S' : pts.O > pts.W ? 'O' : 'W';
    return { hands: h, pts, ns, declarer, dummy: OPP[declarer], leader: next(declarer) };
  }
  throw new Error('kein Blatt gefunden');
}
// Was soll der Alleinspieler ansagen? Acht Karten zusammen machen Trumpf, 25 Punkte machen Vollspiel.
function contract(hands, declarer) {
  const d = OPP[declarer], both = hands[declarer].concat(hands[d]);
  const fits = SUITS.map(s => [s, len(both, s)]).filter(x => x[1] >= 8).sort((a, b) => b[1] - a[1] || SUITS.indexOf(a[0]) - SUITS.indexOf(b[0]));
  const trump = fits.length ? fits[0][0] : null, pts = hcp(both), game = pts >= 25;
  return { trump, fits: fits.map(x => x[0]), pts, game, need: need(trump, game) };
}
const need = (trump, game) => !game ? 7 : !trump ? 9 : (trump === 'S' || trump === 'H') ? 10 : 11;

const api = { CW, OPP, SUITS, next, side, hcp, len, deal, newGame, legal, winnerOf, play, ai, miniDeal, contract, need };
if (typeof window !== 'undefined') window.PLAY = api;
if (typeof module !== 'undefined') module.exports = api;
})();

})();
window.KidsHTML = "<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\">\n <symbol id=\"nut\" viewBox=\"0 0 32 32\"><path d=\"M16 9c7 0 11 5 11 11 0 6-5 9-11 9S5 26 5 20C5 14 9 9 16 9z\" fill=\"#b8742f\"/><path d=\"M7 14c0-5 4-9 9-9s9 4 9 9c-3-2-6-2-9-2s-6 0-9 2z\" fill=\"#7a4a1e\"/><path d=\"M16 3v4\" stroke=\"#5a3412\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><ellipse cx=\"12\" cy=\"20\" rx=\"2.5\" ry=\"4\" fill=\"#d9975a\"/></symbol>\n <symbol id=\"up\" viewBox=\"0 0 24 24\"><path fill=\"currentColor\" d=\"M2 10h4v12H2zM8 22h10c1 0 2-1 2-2l2-8c0-1-1-2-2-2h-6l1-5c0-1-1-3-3-3L8 10z\"/></symbol>\n</svg>\n<header class=\"bar\"><div class=\"wrap\">\n \n <nav class=\"nav\" aria-label=\"Bereiche\"><a href=\"#start\" id=\"navL\">Lektionen</a><a href=\"#ueben\" id=\"navU\">Spielplatz</a><a href=\"#lexikon\" id=\"navX\">Lexikon</a></nav>\n <button class=\"sndb\" id=\"snd\" aria-label=\"T\u00f6ne an oder aus\" aria-pressed=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 9v6h4l5 4V5L8 9z\" fill=\"currentColor\"/><path class=\"w\" d=\"M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"x\" d=\"M16 9l6 6m0-6l-6 6\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg></button>\n <div class=\"nuts\" title=\"Gesammelte N\u00fcsse\"><svg class=\"nut\"><use href=\"#nut\"/></svg><span id=\"nutCount\">0</span></div>\n</div></header>\n<main id=\"app\"><div class=\"wrap\" style=\"padding:60px 18px\">Der Kurs wird geladen \u2026</div></main>\n<footer><div class=\"wrap\"><span>Bridge for Kids \u00b7 20 Lektionen mit Brunton, Freddy, Marie und Elke</span><span>Ein Online-Kurs f\u00fcr Kinder ab 7 Jahren</span></div></footer>";
window.KidsTraining = {"play": 1, "playT": 2, "partner": 4, "sort": 5, "karte": 6, "farbe": 7, "oberUnter": 8, "austeilen": 9, "stich": 10, "spielen": 11, "stichT": 12, "zaehlen": 13, "hcp": 14, "miniBridge": 15, "trumpfSA": 16, "punkteStiche": 17, "sicher": 18, "gebotHoeher": 19, "eroeffnen": 20, "antwort": 21, "schnitt": 22, "sterne": 23, "laenge": 24, "zumKoenig": 25, "trumpfZiehen": 26, "kurzPunkte": 27, "ausspiel": 28, "zweiterDritter": 29};
window.KidsKurs = function (document, location, addEventListener) {
{
/* ---------- Grunddaten ---------- */
const P = { brunton: { n: 'Brunton', t: 'der B\u00e4r' }, freddy: { n: 'Freddy', t: 'der Biber' }, marie: { n: 'Marie', t: 'die F\u00fcchsin', f: 1 }, elke: { n: 'Elke', t: 'das Eichh\u00f6rnchen', f: 1 }, du: { n: 'Du' } };
const KEYS = ['brunton', 'freddy', 'marie', 'elke'];
const SPK = { b: 'brunton', f: 'freddy', m: 'marie', e: 'elke' };
const DIR = { N: 'Norden', O: 'Osten', S: 'S\u00fcden', W: 'Westen' };
const SEATN = { N: 'Nord', O: 'Ost', S: 'S\u00fcd', W: 'West' };
const CW = ['N', 'O', 'S', 'W'];                       // im Uhrzeigersinn
const next = s => CW[(CW.indexOf(s) + 1) % 4];
const OPP = { N: 'S', S: 'N', O: 'W', W: 'O' };
const LEFT = { S: 'W', N: 'O', W: 'N', O: 'S' }, RIGHT = { S: 'O', N: 'W', W: 'S', O: 'N' };
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const rnd = n => Math.random() * n | 0;
const pick = a => a[rnd(a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length; i--;) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]] } return a };
const tok = k => k === 'du' ? '<span class="du">Du</span>' : `<img src="kids/img/tok-${k}.webp" alt="${P[k].n}">`;
// Wer wo sitzt, wird jedes Mal neu gelost. Wichtig ist nur: Partner sitzen sich gegen\u00fcber.
const newSeats = () => { const k = shuffle(KEYS); return { N: k[0], O: k[1], S: k[2], W: k[3] } };
// Das Kind sitzt im S\u00fcden, drei Freunde spielen mit, der vierte schaut zu und gibt Tipps.
const duSeats = () => { const k = shuffle(KEYS); return { N: k[0], O: k[1], S: 'du', W: k[2], coach: k[3] } };
const partnerOf = k => P[k].f ? 'deine Partnerin' : 'dein Partner';
const asp = k => P[k].f ? 'Alleinspielerin' : 'Alleinspieler';

/* ---------- Karten ---------- */
const SU = { S: { n: 'Pik', f: 'pik', c: 'sp', y: '\u2660' }, H: { n: 'Coeur', f: 'coeur', c: 'he', y: '\u2665' }, D: { n: 'Karo', f: 'karo', c: 'di', y: '\u2666' }, C: { n: 'Treff', f: 'treff', c: 'cl', y: '\u2663' } };
const SUITS = ['S', 'H', 'D', 'C'];                    // Rang: Pik > Coeur > Karo > Treff
const SORT = SUITS;                                    // Anzeige immer nach Rang: Pik, Coeur, Karo, Treff
const RN = { 11: 'Bube', 12: 'Dame', 13: 'K\u00f6nig', 14: 'Ass' }, RF = { 11: 'bube', 12: 'dame', 13: 'koenig', 14: 'ass' }, RS = { 11: 'B', 12: 'D', 13: 'K', 14: 'A' };
const HCP = { 14: 4, 13: 3, 12: 2, 11: 1 };
const sy = s => `<span class="${SU[s].c}">${SU[s].y}</span>`;
const cname = c => `${SU[c.s].n}-${RN[c.r] || c.r}`;
const cimg = (c, cls = '') => `<img class="card ${cls}" src="kids/img/cards/${SU[c.s].f}-${RF[c.r] || c.r}.webp" alt="${cname(c)}">`;
const deck = () => SUITS.flatMap(s => Array.from({ length: 13 }, (_, i) => ({ s, r: i + 2 })));
const same = (a, b) => a.s === b.s && a.r === b.r;
const sortHand = h => h.slice().sort((a, b) => SORT.indexOf(a.s) - SORT.indexOf(b.s) || b.r - a.r);
const hcp = h => h.reduce((t, c) => t + (HCP[c.r] || 0), 0);
const len = (h, s) => h.filter(c => c.s === s).length;
const deal = () => { const d = shuffle(deck()); return { N: d.slice(0, 13), O: d.slice(13, 26), S: d.slice(26, 39), W: d.slice(39) } };
const balanced = h => { const l = SUITS.map(s => len(h, s)); return Math.min(...l) >= 2 && l.filter(x => x === 2).length <= 1 };
const until = (f, ok, max = 4000) => { let x; for (let i = 0; i < max; i++) { x = f(); if (ok(x)) return x } return x };
const fan = (h) => `<div class="fan">${sortHand(h).map((c, i) => `<span class="fc" style="--i:${i}">${cimg(c)}</span>`).join('')}</div>`;
const rowC = (cs, cls = 'sm') => `<div class="row">${cs.map((c, i) => `<span class="fc" style="--i:${i}">${cimg(c, cls)}</span>`).join('')}</div>`;
const ranks = (h, s) => h.filter(c => c.s === s).sort((a, b) => b.r - a.r).map(c => RS[c.r] || c.r).join(' ') || '\u2013';
const bidH = b => b === 'Pass' ? 'Pass' : b.replace(/([1-7])(SA|[SHDC])/, (_, l, s) => l + (s === 'SA' ? 'SA' : sy(s)));

/* ---------- Speicher ---------- */
let st = { nuts: {}, done: {} };
try { st = JSON.parse(localStorage.getItem('bfk')) || st } catch (e) { }
try { const old = JSON.parse(localStorage.getItem('bfk-l1')); if (old && !st.nuts[1]) { st.nuts[1] = old.nuts || 0 } } catch (e) { }
const save = () => { try { localStorage.setItem('bfk', JSON.stringify(st)) } catch (e) { } };
const total = () => Object.values(st.nuts).reduce((a, b) => a + b, 0);
const showNuts = () => { $('#nutCount').textContent = total() };
let L = null;                                           // aktuelle Lektion
const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const mid = el => { const r = el.getBoundingClientRect ? el.getBoundingClientRect() : el; return [r.left + r.width / 2, r.top + r.height / 2] };
const popNuts = () => { showNuts(); const n = $('.nuts'); n.classList.remove('pop'); void n.offsetWidth; n.classList.add('pop') };
// eine Nuss fliegt von der richtigen Antwort in den Nussz\u00e4hler
function fly(from) {
  if (!from || calm()) return popNuts();
  const [x0, y0] = mid(from), [x1, y1] = mid($('.nuts .nut'));
  const n = document.createElement('div'); n.className = 'flynut'; n.innerHTML = '<svg viewBox="0 0 32 32"><use href="#nut"/></svg>'; document.body.appendChild(n);
  n.animate([{ transform: `translate(${x0}px,${y0}px) scale(.4)`, opacity: 0 }, { transform: `translate(${x0}px,${y0 - 46}px) scale(1.6)`, opacity: 1, offset: .3 }, { transform: `translate(${x1}px,${y1}px) scale(.8)`, opacity: 1 }],
    { duration: 800, easing: 'cubic-bezier(.5,0,.3,1)' }).onfinish = () => { n.remove(); popNuts() };
}
function burst(from) {
  if (!from || calm()) return;
  const [x, y] = mid(from);
  for (let i = 0; i < 9; i++) {
    const s = document.createElement('i'); s.className = 'spark'; s.textContent = '\u2605'; document.body.appendChild(s);
    const a = i / 9 * 6.283, d = 56 + rnd(34);
    s.animate([{ transform: `translate(${x}px,${y}px) scale(.3)`, opacity: 1 }, { transform: `translate(${x + Math.cos(a) * d}px,${y + Math.sin(a) * d}px) scale(1.2) rotate(90deg)`, opacity: 0 }], { duration: 650, easing: 'ease-out' }).onfinish = () => s.remove();
  }
}
// kleine T\u00f6ne (abschaltbar \u00fcber den Lautsprecher-Knopf)
let actx = null;
function snd(kind) {
  if (st.mute) return;
  try {
    actx ||= new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume();
    const t = actx.currentTime, notes = { ok: [[659, 0], [880, .1]], bad: [[233, 0], [196, .12]], tick: [[784, 0]], card: [[392, 0]], win: [[523, 0], [659, .13], [784, .26], [1047, .39]] }[kind];
    notes.forEach(([f, d]) => { const o = actx.createOscillator(), g = actx.createGain(); o.type = kind === 'bad' ? 'triangle' : 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(.0001, t + d); g.gain.linearRampToValueAtTime(kind === 'bad' || kind === 'card' ? .07 : .11, t + d + .02); g.gain.exponentialRampToValueAtTime(.0001, t + d + (kind === 'card' || kind === 'tick' ? .14 : .34));
      o.connect(g); g.connect(actx.destination); o.start(t + d); o.stop(t + d + .36) });
  } catch (e) { }
}
const showSound = () => { const b = $('#snd'); if (b) { b.setAttribute('aria-pressed', String(!st.mute)); b.title = st.mute ? 'T\u00f6ne sind aus' : 'T\u00f6ne sind an'; b.classList.toggle('off', !!st.mute) } };
const addNut = (from) => { st.nuts[L.n] = (st.nuts[L.n] || 0) + 1; save(); snd('ok'); burst(from); fly(from) };
const doneEx = (i) => { (st.done[L.n] ||= {})[i] = 1; save() };
const lessonDone = l => l.ex.every((_, i) => st.done[l.n]?.[i]);

/* ---------- Bausteine der Anzeige ---------- */
const say = (txt, mood = '', who = 'brunton') => `<div class="say"><img src="kids/img/tok-${who}.webp" alt="${P[who].n}"><div class="bub ${mood}" id="bub">${txt}</div></div>`;
const setSay = (txt, mood = '') => { const b = $('#bub'); if (b) { b.className = 'bub'; void b.offsetWidth; b.className = 'bub pop ' + mood; b.innerHTML = txt } };
const meter = (n, tot) => `<div class="meter">${Array.from({ length: tot }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</div>`;
const compass = () => `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 19 57 50 50 81 43 50z" fill="#fff"/><path d="M50 19 57 50H43z" fill="#e23a4a"/><path d="M19 50 50 43 81 50 50 57z" fill="#ffffffcc"/><circle cx="50" cy="50" r="4.5" fill="#ffc83d"/><g fill="#fff" font-family="Fredoka,sans-serif" font-weight="700" font-size="15" text-anchor="middle"><text x="50" y="14">N</text><text x="50" y="98">S</text><text x="8" y="55.5">W</text><text x="92" y="55.5">O</text></g></svg>`;
const tableTok = (seats, glow, labels = true, extra = {}) => `<div class="tbl"><div class="felt">${compass()}</div>${CW.map(d => `<div class="seat ${d} ${glow === d ? 'glowing' : ''}">${tok(seats[d])}${labels ? `<span class="lab">${extra[d] ?? SEATN[d]}</span>` : ''}</div>`).join('')}</div>`;
// ein Stich auf dem Tisch: Karten je Sitz, Ausspieler markiert
const trickTable = (cards, lead, trump, seats) => `<div class="tbl trick ${trump ? 'hasT' : ''}">${trump ? `<span class="tr">Trumpf ${sy(trump)}</span>` : ''}<div class="felt"></div>${CW.map(d => `<div class="pl ${d} ${d === lead ? 'lead' : ''}">${tok(seats[d])}<span>${P[seats[d]].n}<br><small>${SEATN[d]}</small></span>${d === lead ? `<em>${seats[d] === 'du' ? 'spielst' : 'spielt'} aus</em>` : ''}</div>${cards[d] ? `<div class="spot ${d}" style="--o:${(CW.indexOf(d) - CW.indexOf(lead) + 4) % 4}">${cimg(cards[d])}</div>` : ''}`).join('')}</div>`;

/* ---------- \u00dcbungs-Generatoren (Multiple Choice) ----------
   Jeder liefert { q, side, kind, opts:[{h, ok, why}], good } */
const seatOpts = (seats, correct, why = {}) => CW.map(d => ({ h: `<span class="tok">${tok(seats[d])}</span>${P[seats[d]].n} \u00b7 ${SEATN[d]}`, ok: d === correct, why: why[d] }));
const whoOpts = (list, correct, why) => list.map(k => ({ h: `<span class="tok">${tok(k)}</span>${P[k].n}`, ok: k === correct, why: why && why(k) }));
const textOpts = (list, correct, why) => list.map(x => ({ h: x, ok: x === correct, why }));
const numOpts = (correct, lo = 0, spread = 3) => {
  const s = new Set([correct]); let t = 0; while (s.size < 4) { const sp = spread + (t++ >> 4); const v = correct + rnd(sp * 2 + 1) - sp; if (v >= lo) s.add(v) }
  return [...s].sort((a, b) => a - b).map(v => ({ h: String(v), ok: v === correct }));
};
// zuf\u00e4lliger Stich: Ausspieler, Farbe, Trumpf
function makeTrick(trump) {
  const lead = pick(CW), ls = trump ? pick(SUITS.filter(s => s !== trump)) : pick(SUITS);
  const d = shuffle(deck()), cards = {}; let s = lead;
  for (let i = 0; i < 4; i++) {
    const follow = i === 0 || Math.random() < (trump ? .6 : .75);
    const want = i === 0 || follow ? ls : (trump && Math.random() < .6 ? trump : pick(SUITS.filter(x => x !== ls)));
    const k = d.findIndex(c => c.s === want); cards[s] = d.splice(k, 1)[0]; s = next(s);
  }
  if (trump && !CW.some(x => cards[x].s === trump) && Math.random() < .7) { const x = pick(CW.filter(x => x !== lead)); const k = d.findIndex(c => c.s === trump); cards[x] = d.splice(k, 1)[0] }
  return { lead, ls, cards };
}
const trickWinner = (cards, ls, trump) => { let best = null; for (const d of CW) { const c = cards[d]; const v = c.s === trump ? 100 + c.r : c.s === ls ? c.r : 0; if (!best || v > best.v) best = { d, v } } return best.d };

const GEN = {
  farbe() {
    const [a, b] = shuffle(SUITS).slice(0, 2), hi = SUITS.indexOf(a) < SUITS.indexOf(b) ? a : b;
    return { q: 'Welche Farbe ist h\u00f6her?', kind: 'big', opts: [a, b].map(s => ({ h: `<span class="sym">${sy(s)}</span>${SU[s].n}`, ok: s === hi })),
      good: `Richtig! ${SU[hi].n} ist h\u00f6her. Von klein nach gro\u00df: Treff, Karo, Coeur, Pik.`, bad: `Noch nicht. Die Reihenfolge ist Treff, Karo, Coeur, Pik. Klein f\u00e4ngt der Klee an, ganz oben steht der Spaten.` };
  },
  oberUnter(i) {
    const OB = ['S', 'H'], UN = ['D', 'C'], art = s => OB.includes(s) ? 'Oberfarbe' : 'Unterfarbe', t = i % 4, ob = Math.random() < .5;
    const merk = `Pik ${sy('S')} und Coeur ${sy('H')} sind die Oberfarben. Karo ${sy('D')} und Treff ${sy('C')} sind die Unterfarben.`;
    const haus = 'Denk an die Reihenfolge: Die zwei hohen Farben wohnen oben, die zwei kleinen unten.';
    if (t === 0) {
      const c = { s: pick(ob ? OB : UN), r: 2 + rnd(13) };
      return { q: `Du hast ${cname(c)} in der Hand. Ist ${SU[c.s].n} eine Oberfarbe oder eine Unterfarbe?`, side: `<div class="lone">${cimg(c, 'lg')}</div>`, kind: 'big', opts: textOpts(['Oberfarbe', 'Unterfarbe'], art(c.s)),
        good: `Richtig! ${SU[c.s].n} ${sy(c.s)} ist eine ${art(c.s)}. ${merk}`, bad: `Noch nicht. ${merk}` };
    }
    if (t === 1) {
      const one = pick(ob ? OB : UN), W = ob ? 'Oberfarbe' : 'Unterfarbe';
      return { q: `Welche Farbe ist eine ${W}?`, kind: 'big', opts: shuffle([one, ...(ob ? UN : OB)]).map(s => ({ h: `<span class="sym">${sy(s)}</span>${SU[s].n}`, ok: s === one })),
        good: `Richtig! ${SU[one].n} ${sy(one)} ist eine ${W}. ${merk}`, bad: `Noch nicht. ${haus} ${merk}` };
    }
    if (t === 2) {
      const h = deal().S, [a, b] = ob ? OB : UN, n = len(h, a) + len(h, b), W = ob ? 'Oberfarben' : 'Unterfarben';
      return { q: `Wie viele Karten hast du in den ${W}?`, side: fan(h), kind: 'big', wide: true, opts: numOpts(n, 0, 2),
        good: `Richtig! ${len(h, a)} ${SU[a].n} und ${len(h, b)} ${SU[b].n}, das sind zusammen ${n} Karten in den ${W}.`, bad: `Die ${W} sind ${SU[a].n} ${sy(a)} und ${SU[b].n} ${sy(b)}. Z\u00e4hl diese Karten zusammen.` };
    }
    const ranks = shuffle([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]), ziel = { s: pick(ob ? OB : UN), r: ranks[0] }, W = ob ? 'Oberfarbe' : 'Unterfarbe';
    const rest = [1, 2, 3].map(k => ({ s: (ob ? UN : OB)[k % 2], r: ranks[k] }));
    return { q: `Welche Karte geh\u00f6rt zu einer ${W}?`, kind: 'cards', opts: shuffle([ziel, ...rest]).map(c => ({ h: cimg(c), ok: c === ziel })),
      good: `Richtig! ${cname(ziel)}: ${SU[ziel.s].n} ${sy(ziel.s)} ist eine ${W}.`, bad: `Noch nicht. ${merk}` };
  },
  karte() {
    const s = pick(SUITS), [a, b] = shuffle(Array.from({ length: 13 }, (_, i) => i + 2)).slice(0, 2).map(r => ({ s, r })), hi = a.r > b.r ? a : b;
    return { q: 'Welche Karte ist h\u00f6her?', kind: 'cards', opts: [a, b].map(c => ({ h: cimg(c), ok: c === hi })),
      good: `Richtig! ${cname(hi)} ist h\u00f6her.`, bad: 'Noch nicht. Ganz oben steht das Ass, dann K\u00f6nig, Dame, Bube, dann 10 bis 2.' };
  },
  geben() {
    const t = rnd(3), seats = newSeats(), g = pick(CW), nx = next(g), G = P[seats[g]].n, X = P[seats[nx]].n;
    if (t === 0) return { q: `${G} gibt die Karten. Wer bekommt die erste Karte?`, side: tableTok(seats, g), kind: 'tok', opts: seatOpts(seats, nx), good: `Richtig! Die erste Karte bekommt der Spieler links vom Geber. Das ist ${X} im ${DIR[nx]}.`, bad: 'Die erste Karte bekommt der Spieler links vom Geber. Das ist der n\u00e4chste Platz im Uhrzeigersinn.' };
    if (t === 1) return { q: `${G} hat gerade eine Karte bekommen. Wer bekommt die n\u00e4chste?`, side: tableTok(seats, g), kind: 'tok', opts: seatOpts(seats, nx), good: `Richtig! Nach ${SEATN[g]} kommt ${SEATN[nx]}.`, bad: 'Denk an den Uhrzeigersinn: Nord, Ost, S\u00fcd, West und wieder Nord.' };
    return pick([
      { q: 'Wie viele Karten bekommt jeder Spieler?', kind: 'big', opts: numOpts(13, 4).map(o => ({ ...o })), good: 'Richtig! 52 Karten f\u00fcr 4 Spieler, das sind 13 f\u00fcr jeden.', bad: '52 Karten werden an vier Spieler verteilt. Wie viele sind das f\u00fcr jeden?' },
      { q: 'Wie viele Karten hat ein ganzes Spiel?', kind: 'big', opts: textOpts(['32', '40', '52', '54'], '52'), good: 'Richtig! 52 Karten: vier Farben mit je 13 Karten.', bad: 'Es sind vier Farben mit je 13 Karten.' }]);
  },
  kompass(i, ex) {
    const seats = newSeats(), d = pick(CW), k = seats[d], K = P[k].n;
    const t = (ex.lr ? [1, 2, 0, 2, 1, 0] : [3, 4, 0, 4, 3, 0])[i % 6];
    const tip = 'Schau auf den Kompass in der Tischmitte: Nord ist oben, S\u00fcd unten, West links und Ost rechts.';
    if (t === 3) return { q: `Auf welchem Platz sitzt ${K}?`, side: tableTok(seats, d, false), kind: 'big', opts: CW.map(x => ({ h: `<b class="dl">${x}</b>${SEATN[x]}`, ok: x === d })), good: `Richtig! ${K} sitzt im ${DIR[d]}.`, bad: tip };
    if (t === 4) return { q: `Wer sitzt im ${DIR[d]}?`, side: tableTok(seats, null, false), kind: 'tok', opts: whoOpts(shuffle(KEYS), k), good: `Richtig! Im ${DIR[d]} sitzt ${K}.`, bad: tip };
    const face = `${K} schaut zur Tischmitte.`;
    const [ask, a, why] = [[`Wer sitzt ${K} gegen\u00fcber?`, OPP[d], `Gegen\u00fcber vom ${DIR[d]} liegt der ${DIR[OPP[d]]}. Wer sich gegen\u00fcbersitzt, spielt zusammen.`], [`Wer sitzt links von ${K}?`, LEFT[d], `${face} Links ist dann der ${DIR[LEFT[d]]}. Das ist auch der n\u00e4chste Platz im Uhrzeigersinn.`], [`Wer sitzt rechts von ${K}?`, RIGHT[d], `${face} Rechts ist dann der ${DIR[RIGHT[d]]}.`]][t];
    return { q: ask, side: tableTok(seats, d), kind: 'tok', opts: whoOpts(CW.filter(x => x !== d).map(x => seats[x]), seats[a]), good: 'Richtig! ' + why, bad: 'Noch nicht. ' + why };
  },
  partner(i) {
    const me = i % 2 === 1, seats = newSeats(), d = pick(CW); if (me) seats[d] = 'du';   // jede zweite Runde sitzt das Kind selbst am Tisch
    const k = seats[d], p = seats[OPP[d]], K = P[k].n, PN = P[p].n;
    return { q: me ? `Du sitzt im ${DIR[d]}. Mit wem spielst du zusammen?` : `Mit wem spielt ${K} zusammen?`, side: tableTok(seats, d), kind: 'tok',
      opts: whoOpts(CW.filter(x => x !== d).map(x => seats[x]), p, x => `${P[x].n} sitzt neben ${me ? 'dir' : K}. Partner sitzen sich gegen\u00fcber.`),
      good: me ? `Richtig! ${PN} sitzt dir gegen\u00fcber. Ihr seid ein Team.` : `Richtig! ${PN} sitzt ${K} gegen\u00fcber. Die beiden sind ein Team.` };
  },
  figur() {
    const fig = { s: pick(SUITS), r: 11 + rnd(4) }, rest = shuffle([2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 3).map(r => ({ s: pick(SUITS), r }));
    return { q: 'Welche Karte ist eine Figur?', kind: 'cards', opts: shuffle([fig, ...rest]).map(c => ({ h: cimg(c), ok: c === fig })),
      good: `Richtig! ${fig.r === 14 ? 'Das' : fig.r === 12 ? 'Die' : 'Der'} ${RN[fig.r]} ist eine Figur. Die vier Figuren sind Ass, K\u00f6nig, Dame und Bube.`, bad: 'Noch nicht. Figuren sind nur Ass, K\u00f6nig, Dame und Bube.' };
  },
  stich(i, ex) {
    const seats = newSeats(), trump = ex.trump ? pick(SUITS) : null, t = makeTrick(trump), w = trickWinner(t.cards, t.ls, trump), wc = t.cards[w], W = P[seats[w]].n;
    const why = wc.s === trump && t.ls !== trump ? `${W} sticht mit Trumpf ${sy(trump)}. Trumpf schl\u00e4gt jede andere Farbe.`
      : `${SU[t.ls].n} ${sy(t.ls)} wurde ausgespielt. Die h\u00f6chste ${SU[t.ls].n}-Karte ist ${cname(wc)}.` + (trump ? ` Niemand hat gestochen.` : '');
    return { q: `${P[seats[t.lead]].n} spielt aus. Wer gewinnt den Stich?`, side: trickTable(t.cards, t.lead, trump, seats), kind: 'tok', opts: seatOpts(seats, w), good: 'Richtig! ' + why, bad: trump ? 'Noch nicht. Schau zuerst: Hat jemand Trumpf gelegt? Sonst gewinnt die h\u00f6chste Karte der ausgespielten Farbe.' : 'Noch nicht. Nur die ausgespielte Farbe kann gewinnen. Die anderen Farben z\u00e4hlen nicht.' };
  },
  werAus() {
    const seats = newSeats(), t = makeTrick(null), w = trickWinner(t.cards, t.ls, null);
    return { q: 'Der Stich ist fertig. Wer spielt jetzt die n\u00e4chste Karte aus?', side: trickTable(t.cards, t.lead, null, seats), kind: 'tok', opts: seatOpts(seats, w), good: `Richtig! ${P[seats[w]].n} hat den Stich mit ${cname(t.cards[w])} gewonnen und spielt als N\u00e4chstes aus.`, bad: 'Wer den Stich gewinnt, spielt als N\u00e4chstes aus. Schau, wer die h\u00f6chste Karte der ausgespielten Farbe hat.' };
  },
  spielen() {
    const void_ = Math.random() < .35, who = pick(KEYS);
    const r = until(() => { const d = shuffle(deck()); const lead = d[0]; const hand = d.slice(1, 9); return { lead, hand } }, x => (len(x.hand, x.lead.s) === 0) === void_);
    const has = len(r.hand, r.lead.s) > 0;
    return { q: `${P[who].n} spielt ${cname(r.lead)} aus. Welche Karte darfst du legen?`, side: `<div class="lone">${cimg(r.lead)}<span class="who">${tok(who)}${P[who].n} spielt aus</span></div>`, kind: 'hand',
      opts: sortHand(r.hand).map(c => ({ h: cimg(c), ok: !has || c.s === r.lead.s, why: `Du hast noch ${SU[r.lead.s].n}. Hast du die Farbe, musst du sie zeigen.` })),
      good: has ? `Richtig! Du musst ${SU[r.lead.s].n} bedienen.` : `Richtig! Du hast kein ${SU[r.lead.s].n}, darum darfst du abwerfen. Am kl\u00fcgsten ist eine kleine Karte.` };
  },
  partnerStich() {
    const r = until(() => {
      const d = shuffle(deck()), s = d[0].s, inS = d.filter(c => c.s === s);
      const lead = inS[0], pc = inS[1], oc = inS[2], mine = d.filter(c => c.s === s).slice(3, 3 + 2 + rnd(2)), other = d.filter(c => c.s !== s).slice(0, 7 - mine.length);
      return { lead, pc, oc, mine, hand: [...mine, ...other] };
    }, x => x.pc.r > x.lead.r && x.pc.r > x.oc.r && x.mine.some(c => c.r < x.pc.r) && x.mine.some(c => c.r > x.pc.r));
    const seats = duSeats(), p = seats.N, PN = P[p].n;
    return { q: `${PN} ist ${partnerOf(p)} und liegt mit ${cname(r.pc)} vorn. Welche Karte legst du?`, side: trickTable({ W: r.lead, N: r.pc, O: r.oc }, 'W', null, seats), kind: 'hand',
      opts: sortHand(r.hand).map(c => ({ h: cimg(c), ok: c.s === r.pc.s && c.r < r.pc.r, why: c.s !== r.pc.s ? `Du hast ${SU[r.pc.s].n}, also musst du bedienen.` : `Damit nimmst du ${PN} den Stich weg. ${PN} gewinnt ihn doch schon!` })),
      good: `Richtig! ${PN} gewinnt den Stich schon. Darum legst du eine kleine Karte.` };
  },
  darfStechen() {
    const trump = pick(SUITS), ls = pick(SUITS.filter(s => s !== trump)), has = Math.random() < .5, who = pick(KEYS);
    const r = until(() => shuffle(deck()).slice(0, 8), h => (len(h, ls) > 0) === has && len(h, trump) > 0);
    return { q: `Trumpf ist ${SU[trump].n} ${sy(trump)}. ${P[who].n} spielt ${SU[ls].n} ${sy(ls)} aus. Darfst du mit Trumpf stechen?`, side: fan(r), kind: 'big',
      opts: [{ h: 'Ja, ich darf stechen', ok: !has, why: `Schau genau: Du hast noch ${SU[ls].n}. Dann musst du bedienen.` }, { h: 'Nein, ich muss bedienen', ok: has, why: `Du hast kein ${SU[ls].n} mehr, also darfst du stechen.` }],
      good: has ? `Richtig! Du hast ${SU[ls].n}, also musst du bedienen. Erst bedienen, dann stechen.` : `Richtig! Du hast kein ${SU[ls].n}, darum darfst du mit ${SU[trump].n} stechen.` };
  },
  zaehlen() {
    const s = pick(SUITS), cs = shuffle(Array.from({ length: 13 }, (_, i) => ({ s, r: i + 2 }))), h = 2 + rnd(4), p = 3 + rnd(6), mine = cs.slice(0, h), played = cs.slice(h, h + p), out = 13 - h - p;
    return { q: `Wie viele ${SU[s].n}-Karten ${sy(s)} sind noch bei den anderen?`, side: `<div class="lbl">Schon gespielt</div>${rowC(played)}<div class="lbl">Deine Karten</div>${rowC(mine)}`, kind: 'big',
      opts: numOpts(out, 0, 2), good: `Richtig! 13 \u2212 ${h} \u2212 ${p} = ${out}.`, bad: `Rechne wie Elke: 13 minus deine ${h} Karten minus ${p} gespielte.` };
  },
  hoheKarte() {
    const s = pick(SUITS), hon = [14, 13, 12, 11], out = pick(hon), rest = shuffle(hon.filter(r => r !== out));
    const mine = [], played = []; rest.forEach(r => (Math.random() < .5 ? mine : played).push({ s, r }));
    const small = shuffle(Array.from({ length: 9 }, (_, i) => i + 2)); played.push({ s, r: small[0] }, { s, r: small[1] }); mine.push({ s, r: small[2] });
    return { q: `Welche hohe ${SU[s].n}-Karte ist noch bei den anderen?`, side: `<div class="lbl">Schon gespielt</div>${rowC(played)}<div class="lbl">Deine Karten</div>${rowC(mine)}`, kind: 'cards',
      opts: hon.map(r => ({ h: cimg({ s, r }), ok: r === out, why: `${RN[r]} ist schon gespielt oder in deiner Hand.` })), good: `Richtig! ${RN[out]} fehlt noch. Merk dir das wie Elke ihre N\u00fcsse.` };
  },
  wert() {
    const r = pick([14, 13, 12, 11, 11 - rnd(9)]), c = { s: pick(SUITS), r };
    return { q: `Wie viele Punkte ist ${cname(c)} wert?`, side: `<div class="lone">${cimg(c, 'lg')}</div>`, kind: 'big', opts: [0, 1, 2, 3, 4].map(v => ({ h: String(v), ok: v === (HCP[r] || 0) })), good: HCP[r] ? `Richtig! ${RN[r]} z\u00e4hlt ${HCP[r]}.` : 'Richtig! Nur Ass, K\u00f6nig, Dame und Bube bekommen Punkte.', bad: 'Ass 4, K\u00f6nig 3, Dame 2, Bube 1. Alle anderen Karten z\u00e4hlen 0.' };
  },
  hcp() {
    const h = deal().S, p = hcp(h);
    return { q: 'Wie viele Punkte hat dieses Blatt?', side: fan(h), kind: 'big', opts: numOpts(p, 0, 3), good: `Richtig, ${p} Punkte!${p > 10 ? ' Das sind mehr als 10, also ein gutes Blatt.' : ''}`, bad: 'Z\u00e4hl die Figuren einzeln: Ass 4, K\u00f6nig 3, Dame 2, Bube 1.', wide: true };
  },
  rest() {
    const a = 6 + rnd(10), b = 4 + rnd(10);
    return { q: `Du hast ${a} Punkte, dein Partner hat ${b}. Wie viele Punkte haben die beiden Gegner zusammen?`, kind: 'big', opts: numOpts(40 - a - b, 0, 4), good: `Richtig! 40 \u2212 ${a} \u2212 ${b} = ${40 - a - b}.`, bad: 'Im ganzen Spiel gibt es 40 Punkte. Zieh eure Punkte davon ab.' };
  },
  miniBridge() {
    const pts = until(() => { const d = deal(); return Object.fromEntries(CW.map(x => [x, hcp(d[x])])) }, p => p.N + p.S !== 20 && p[p.N + p.S > 20 ? 'N' : 'O'] !== p[p.N + p.S > 20 ? 'S' : 'W']);
    const seats = newSeats(), nm = d => P[seats[d]].n;
    const ns = pts.N + pts.S > 20, [a, b] = ns ? ['N', 'S'] : ['O', 'W'], decl = pts[a] > pts[b] ? a : b, dummy = OPP[decl], ld = next(decl);
    const side = tableTok(seats, null, true, Object.fromEntries(CW.map(d => [d, pts[d] + ' P'])));
    const pn = (x, y) => `${nm(x)} und ${nm(y)}`, pair = ns ? pn('N', 'S') : pn('O', 'W'), half = pts[a] + pts[b];
    const q = pick([
      { q: 'Alle haben ihre Punkte angesagt. Welches Paar spielt?', kind: 'big', opts: [{ h: pn('N', 'S'), ok: ns }, { h: pn('O', 'W'), ok: !ns }], good: `Richtig! ${pair} haben zusammen ${half} Punkte, die anderen nur ${40 - half}.`, bad: 'Z\u00e4hl die Punkte der Partner zusammen. Das Paar mit mehr Punkten spielt.' },
      { q: 'Wer wird Alleinspieler?', kind: 'tok', opts: seatOpts(seats, decl), good: `Richtig! ${pair} spielen, und ${nm(decl)} hat in diesem Paar mehr Punkte.`, bad: 'Such erst das st\u00e4rkere Paar. Darin wird Alleinspieler, wer mehr Punkte hat.' },
      { q: 'Wer wird Dummy und legt die Karten offen hin?', kind: 'tok', opts: seatOpts(seats, dummy), good: `Richtig! ${nm(decl)} ist ${asp(seats[decl])}. Gegen\u00fcber sitzt ${nm(dummy)} und wird Dummy.`, bad: 'Der Dummy sitzt dem Alleinspieler gegen\u00fcber. Such also erst den Alleinspieler.' },
      { q: 'Wer spielt die erste Karte aus?', kind: 'tok', opts: seatOpts(seats, ld), good: `Richtig! ${nm(decl)} ist ${asp(seats[decl])}, und links davon sitzt ${nm(ld)}.`, bad: 'Der Gegner links vom Alleinspieler spielt aus. Links hei\u00dft: der n\u00e4chste Platz im Uhrzeigersinn.' }]);
    return { ...q, side };
  },
  trumpfSA() {
    const r = until(deal, d => SUITS.filter(s => len(d.N, s) + len(d.S, s) >= 8).length <= 1);
    const fit = SUITS.find(s => len(r.N, s) + len(r.S, s) >= 8);
    const side = nsTable(r, true, 'Dein Partner', 'Du');
    return { q: 'Oben liegen die Karten von deinem Partner, unten deine. Gibt es eine Trumpffarbe?', side, kind: 'big', wide: true,
      opts: [...SUITS.map(s => ({ h: `Trumpf ${sy(s)}`, ok: s === fit })), { h: 'Sans Atout', ok: !fit }],
      good: fit ? `Richtig! In ${SU[fit].n} habt ihr zusammen ${len(r.N, fit) + len(r.S, fit)} Karten. Acht oder mehr machen Trumpf.` : 'Richtig! Keine Farbe hat zusammen acht Karten, also spielt ihr Sans Atout.',
      bad: 'Z\u00e4hl in jeder Farbe deine Karten und die von deinem Partner zusammen. Acht oder mehr machen Trumpf.' };
  },
  vollspiel() {
    const want = Math.random() < .5; let r, p, t = 0;
    do { r = deal(); p = hcp(r.N) + hcp(r.S) } while ((p >= 25) !== want && ++t < 400);
    return { q: `Du hast ${hcp(r.S)} Punkte, dein Partner hat ${hcp(r.N)}. Spielt ihr Teilspiel oder Vollspiel?`, kind: 'big', opts: [{ h: 'Teilspiel', ok: p < 25 }, { h: 'Vollspiel', ok: p >= 25 }],
      good: `Richtig! Zusammen ${p} Punkte${p >= 25 ? ', das reicht f\u00fcr ein Vollspiel.' : ', das ist weniger als 25. Also Teilspiel.'}`, bad: 'Z\u00e4hl beide zusammen: Ab 25 Punkten spielt ihr Vollspiel.' };
  },
  stichzahl() {
    const s = pick(['S', 'H', 'D', 'C', 'SA']), need = s === 'SA' ? 9 : 'SH'.includes(s) ? 10 : 11;
    return { q: `Wie viele Stiche braucht ihr f\u00fcr ein Vollspiel in ${s === 'SA' ? 'Sans Atout' : SU[s].n + ' ' + sy(s)}?`, kind: 'big', opts: [7, 9, 10, 11].map(v => ({ h: String(v), ok: v === need })),
      good: `Richtig, ${need} Stiche.`, bad: 'Vollspiel: 9 Stiche in Sans Atout, 10 in Pik oder Coeur, 11 in Karo oder Treff.' };
  },
  sicher() {
    const s = pick(SUITS);
    const r = until(() => { const cs = shuffle(Array.from({ length: 13 }, (_, i) => i + 2)); const a = 2 + rnd(3), b = 1 + rnd(4); return { n: cs.slice(0, a).sort((x, y) => y - x), s: cs.slice(a, a + b).sort((x, y) => y - x) } }, x => x.n.concat(x.s).some(v => v >= 12) && (x.n.concat(x.s).includes(14) || Math.random() < .2));
    const all = new Set([...r.n, ...r.s]); let top = 0; for (let v = 14; all.has(v); v--) top++;
    const mx = Math.max(r.n.length, r.s.length), sure = Math.min(top, mx);
    const why = top === 0 ? 'Das Ass fehlt, also ist kein Stich sicher.' : top > mx ? `Ihr habt ${top} hohe Karten ohne L\u00fccke, aber die l\u00e4ngere Hand hat nur ${mx} Karten. Also ${sure}.` : `Ihr habt ${top} hohe Karte${top > 1 ? 'n' : ''} ohne L\u00fccke von oben. ${sure === 1 ? 'Das ist 1 sicherer Stich.' : `Das sind ${sure} sichere Stiche.`}`;
    return { q: `Wie viele sichere Stiche habt ihr in ${SU[s].n} ${sy(s)}?`, side: `<div class="lbl">Dein Partner</div>${rowC(r.n.map(v => ({ s, r: v })))}<div class="lbl">Du</div>${rowC(r.s.map(v => ({ s, r: v })))}`, kind: 'big',
      opts: [0, 1, 2, 3, 4].map(v => ({ h: String(v), ok: v === sure })), good: 'Richtig! ' + why, bad: 'Noch nicht. Z\u00e4hl von oben: Ass, K\u00f6nig, Dame \u2026 und h\u00f6r bei der ersten L\u00fccke auf.' };
  },
  gebotHoeher() {
    const all = BIDS(); const [a, b] = shuffle(all).slice(0, 2); const hi = all.indexOf(a) > all.indexOf(b) ? a : b;
    return { q: 'Welches Gebot ist h\u00f6her?', kind: 'big', opts: [a, b].map(x => ({ h: `<span class="bid">${bidH(x)}</span>`, ok: x === hi })),
      good: `Richtig! ${bidH(hi)} ist h\u00f6her.`, bad: 'Zuerst z\u00e4hlt die Zahl. Bei gleicher Zahl gilt die Leiter: \u2663 < \u2666 < \u2665 < \u2660 < SA.' };
  },
  naechstes() {
    const all = BIDS(), i = rnd(all.length - 6), b = all[i], nx = all[i + 1];
    const opts = shuffle([nx, all[i + 2], all[i + 3], b]);
    return { q: `Zuletzt wurde ${bidH(b)} geboten. Was ist das niedrigste Gebot, das du jetzt sagen darfst?`, kind: 'big', opts: opts.map(x => ({ h: `<span class="bid">${bidH(x)}</span>`, ok: x === nx })),
      good: `Richtig! Nach ${bidH(b)} kommt ${bidH(nx)}.`, bad: 'Geh auf der Leiter nur eine Sprosse nach oben: \u2663, \u2666, \u2665, \u2660, SA, dann die n\u00e4chste Zahl.' };
  },
  gebotStiche() {
    const b = pick(BIDS()), need = +b[0] + 6;
    return { q: `Ihr spielt ${bidH(b)}. Wie viele Stiche m\u00fcsst ihr machen?`, kind: 'big', opts: numOpts(need, 7, 2).filter(o => +o.h <= 13), good: `Richtig! ${b[0]} plus 6 sind ${need} Stiche.`, bad: 'Rechne: die Zahl im Gebot plus sechs.' };
  },
  eroeffnen() {
    const h = until(() => deal().S, x => { const p = hcp(x); return p >= 8 && p <= 18 && (p >= 12 || Math.random() < .2) });
    const want = openBid(h), p = hcp(h);
    return { q: `Du bist zuerst dran und hast ${p} Punkte. Was er\u00f6ffnest du?`, side: fan(h), kind: 'big', wide: true,
      opts: ['Pass', '1C', '1D', '1H', '1S', '1SA'].map(b => ({ h: `<span class="bid">${bidH(b)}</span>`, ok: b === want })), good: 'Richtig! ' + openWhy(h, want), bad: 'Noch nicht. ' + openWhy(h, want, true) };
  },
  darfEroeffnen() {
    const h = until(() => deal().S, x => { const p = hcp(x); return p >= 7 && p <= 16 }), p = hcp(h), yes = p >= 12;
    return { q: 'Z\u00e4hl deine Punkte. Darfst du er\u00f6ffnen?', side: fan(h), kind: 'big', wide: true, opts: [{ h: 'Ja, ich er\u00f6ffne', ok: yes }, { h: 'Nein, ich sage Pass', ok: !yes }],
      good: `Richtig! Du hast ${p} Punkte. ${yes ? 'Ab 12 Punkten darfst du er\u00f6ffnen.' : 'Unter 12 Punkten sagst du Pass.'}`, bad: `Z\u00e4hl noch einmal nach: Ass 4, K\u00f6nig 3, Dame 2, Bube 1. Du hast ${p} Punkte. Er\u00f6ffnen darfst du ab 12.` };
  },
  fit() {
    const M = pick(['H', 'S']), p = pick(KEYS), want = Math.random() < .5, h = until(() => deal().S, x => (len(x, M) >= 3) === want), n = len(h, M);
    return { q: `${P[p].n} ist ${partnerOf(p)} und er\u00f6ffnet ${bidH('1' + M)}. Habt ihr einen Fit?`, side: fan(h), kind: 'big', wide: true, opts: [{ h: 'Ja, wir haben einen Fit', ok: n >= 3 }, { h: 'Nein, kein Fit', ok: n < 3 }],
      good: `Richtig! ${P[p].n} hat mindestens f\u00fcnf ${SU[M].n}, du hast ${n || 'keins'}. ${n >= 3 ? 'Zusammen sind das acht oder mehr. Das ist ein Fit!' : 'Zusammen sind das zu wenige f\u00fcr einen Fit.'}`,
      bad: `Z\u00e4hl deine ${SU[M].n}-Karten. Hast du drei oder mehr, habt ihr zusammen mindestens acht. Das ist ein Fit.` };
  },
  antwort() {
    const M = pick(['H', 'S']), pk = pick(KEYS);
    const r = until(() => { const d = deal(); return d.S }, h => { const a = answerBid(h, M); return a && (a !== 'Pass' || Math.random() < .4) });
    const want = answerBid(r, M), p = hcp(r);
    return { q: `${P[pk].n} ist ${partnerOf(pk)} und er\u00f6ffnet ${bidH('1' + M)}. Du hast ${p} Punkte. Was antwortest du?`, side: fan(r), kind: 'big', wide: true,
      opts: ['Pass', '1S', '1SA', '2' + M, '3' + M, '4' + M].filter((b, i, a) => a.indexOf(b) === i && !(M === 'S' && b === '1S')).map(b => ({ h: `<span class="bid">${bidH(b)}</span>`, ok: b === want })),
      good: 'Richtig! ' + ansWhy(r, M, want), bad: 'Noch nicht. ' + ansWhy(r, M, want) };
  },
  antwortSA() {
    const sa = p => p <= 8 ? 'Pass' : p === 9 ? '2SA' : '3SA', ziel = pick(['Pass', '2SA', '3SA']);
    const r = until(() => deal().S, h => hcp(h) >= 4 && hcp(h) <= 14 && SUITS.every(s => len(h, s) <= 4) && sa(hcp(h)) === ziel), p = hcp(r), pk = pick(KEYS);
    const want = sa(p);
    return { q: `${P[pk].n} ist ${partnerOf(pk)} und er\u00f6ffnet 1SA. Das zeigt 15 bis 17 Punkte. Du hast ${p} Punkte. Was antwortest du?`, side: fan(r), kind: 'big', wide: true,
      opts: ['Pass', '2SA', '3SA'].map(b => ({ h: `<span class="bid">${bidH(b)}</span>`, ok: b === want })),
      good: `Richtig! ${p} Punkte: ${want === 'Pass' ? 'Bis 8 Punkte reicht es nicht f\u00fcr ein Vollspiel, also Pass.' : want === '2SA' ? 'Mit genau 9 Punkten sagst du 2SA. Das hei\u00dft: Vielleicht reicht es f\u00fcr ein Vollspiel.' : 'Ab 10 Punkten habt ihr zusammen mindestens 25, also 3SA.'}`,
      bad: 'Auf 1SA: bis 8 Punkte Pass, mit genau 9 Punkten 2SA, ab 10 Punkten 3SA.' };
  },
  schnitt() {
    const s = pick(SUITS), top = Math.random() < .75 ? 'N' : 'S', low = OPP[top], good = top === 'N' ? 'W' : 'O', bad = OPP[good];
    const x = 2 + rnd(5), lo = shuffle([3, 4, 5, 6, 7, 8, 9].filter(v => v !== x)).slice(0, 3).sort((a, b) => b - a);
    const gabel = [{ s, r: 14 }, { s, r: 12 }, { s, r: x }], small = lo.map(r => ({ s, r }));
    const layout = k => `<div class="lay"><div class="ln">Nord</div>${rowC(top === 'N' ? gabel : small)}<div class="ln">S\u00fcd</div>${rowC(top === 'N' ? small : gabel)}${k ? `<div class="kpos">K\u00f6nig ${sy(s)} sitzt bei <b>${SEATN[k]}</b></div>` : ''}</div>`;
    const t = rnd(4);
    if (t === 0) return { q: `${SEATN[top]} hat Ass und Dame. Von welcher Hand spielst du die erste kleine Karte?`, side: layout(), kind: 'big', opts: [{ h: SEATN[top], ok: false }, { h: SEATN[low], ok: true }], good: `Richtig! Du spielst von ${SEATN[low]} auf die Gabel zu. So muss ${SEATN[good]} sich zuerst entscheiden.`, bad: 'Spiel immer auf die Gabel zu, also von der anderen Hand.' };
    if (t === 1) return { q: `Du spielst klein von ${SEATN[low]}, ${SEATN[good]} legt eine kleine Karte. Was legst du von ${SEATN[top]}?`, side: layout(), kind: 'cards', opts: gabel.map(c => ({ h: cimg(c), ok: c.r === 12, why: c.r === 14 ? 'Mit dem Ass gewinnst du zwar, aber dann frisst der K\u00f6nig sp\u00e4ter deine Dame.' : 'Mit der kleinen Karte verschenkst du den Stich.' })), good: 'Richtig! Du legst die Dame und hoffst, dass der K\u00f6nig hinter dir nicht liegt.' };
    if (t === 2) return { q: 'Wo muss der K\u00f6nig sitzen, damit der Schnitt klappt?', side: layout(), kind: 'big', opts: [{ h: SEATN[good], ok: true }, { h: SEATN[bad], ok: false }], good: `Richtig! Der K\u00f6nig muss bei ${SEATN[good]} sitzen, also vor der Gabel. Dann spielt ${SEATN[good]} zuerst.`, bad: `Sitzt der K\u00f6nig bei ${SEATN[bad]}, liegt er hinter der Gabel und frisst die Dame.` };
    const k = Math.random() < .5 ? good : bad;
    return { q: 'Du spielst den Schnitt. Gewinnt die Dame?', side: layout(k), kind: 'big', opts: [{ h: 'Ja, die Dame gewinnt', ok: k === good }, { h: 'Nein, der K\u00f6nig frisst sie', ok: k === bad }], good: k === good ? `Richtig! Der K\u00f6nig sitzt bei ${SEATN[good]} vor der Gabel. Die Dame gewinnt.` : `Richtig, leider! Der K\u00f6nig sitzt bei ${SEATN[bad]} hinter der Gabel.`, bad: `Schau, wo der K\u00f6nig sitzt: Vor der Gabel (bei ${SEATN[good]}) gewinnt die Dame, dahinter nicht.` };
  },
  // ---- Bruntons Trickkiste (Lektionen 17\u201320 und die Punkte-Leiter): Themen aus dem DBV-Heft \u201eBridge for Kids\u201c, eigene Bl\u00e4tter ----
  punkteStiche() {
    const steps = [[20, 22, 7], [23, 24, 8], [25, 26, 9], [27, 29, 10], [30, 32, 11], [33, 36, 12]];
    const x = pick(steps), p = x[0] + rnd(x[1] - x[0] + 1), lo = Math.max(4, p - 21), hi = Math.min(21, p - 4), a = lo + rnd(hi - lo + 1), b = p - a;
    const leiter = `<div class="leiter"><div class="lh">Bruntons Punkte-Leiter</div>${steps.slice().reverse().map(y => `<div><b>${y[0]} bis ${y[1]} Punkte</b><span>${y[2]} Stiche</span></div>`).join('')}</div>`;
    return { q: `Du hast ${a} Punkte, dein Partner hat ${b}. Schau auf die Punkte-Leiter: Wie viele Stiche traut ihr euch zu?`, side: leiter, kind: 'big',
      opts: numOpts(x[2], 7, 2).filter(o => +o.h <= 13), good: `Richtig! Zusammen habt ihr ${p} Punkte. Das reicht meistens f\u00fcr ${x[2]} Stiche.`, bad: 'Z\u00e4hl erst eure Punkte zusammen. Such die Zahl dann auf der Leiter.' };
  },
  gegnerKarten() {
    const s = pick(SUITS), a = 2 + rnd(4), b = 2 + rnd(4), cs = shuffle(Array.from({ length: 13 }, (_, i) => i + 2)).slice(0, a + b);
    const n = cs.slice(0, a).sort((x, y) => y - x), m = cs.slice(a).sort((x, y) => y - x), opp = 13 - a - b;
    return { q: `Wie viele ${SU[s].n}-Karten ${sy(s)} haben die Gegner zusammen?`, side: `<div class="lbl">Dein Partner</div>${rowC(n.map(r => ({ s, r })))}<div class="lbl">Du</div>${rowC(m.map(r => ({ s, r })))}`, kind: 'big',
      opts: numOpts(opp, 2, 2), good: `Richtig! Ihr habt ${a} + ${b} = ${a + b} Karten. 13 minus ${a + b} sind ${opp}.`, bad: 'Z\u00e4hl eure Karten zusammen und zieh sie von 13 ab. Jede Farbe hat 13 Karten.' };
  },
  laenge() {
    const s = pick(SUITS), L = 4 + rnd(3), S = L === 6 ? 2 + rnd(2) : 3 - (L === 5 && Math.random() < .3 ? 1 : 0), opp = 13 - L - S, mx = Math.ceil(opp / 2), mn = opp - mx;
    const tops = [14, 13, 12].slice(0, mx), small = shuffle([2, 3, 4, 5, 6, 7, 8, 9]), give = S >= 2 && Math.random() < .4 ? tops[tops.length - 1] : 0;
    const long = tops.filter(v => v !== give).concat(small.slice(0, L - mx + (give ? 1 : 0))).sort((x, y) => y - x), short = (give ? [give] : []).concat(small.slice(5, 5 + S - (give ? 1 : 0))).sort((x, y) => y - x);
    const me = Math.random() < .5, top = me ? short : long, bot = me ? long : short;
    const side = `<div class="lbl">Dein Partner</div>${rowC(top.map(r => ({ s, r })))}<div class="lbl">Du</div>${rowC(bot.map(r => ({ s, r })))}<div class="kpos">Bei den Gegnern: <b>${mx}</b> und <b>${mn}</b> Karten</div>`;
    if (Math.random() < .35) return { q: `Wie oft m\u00fcsst ihr ${SU[s].n} ${sy(s)} spielen, bis die Gegner keine Karte dieser Farbe mehr haben?`, side, kind: 'big', opts: [1, 2, 3, 4].map(v => ({ h: v + '-mal', ok: v === mx })),
      good: `Richtig! Ein Gegner hat ${mx} Karten. Nach ${mx} Runden sind beide leer.`, bad: 'Schau auf den Gegner mit den meisten Karten. So oft m\u00fcsst ihr die Farbe spielen.' };
    return { q: `Ihr spielt ${SU[s].n} ${sy(s)} von oben: erst die hohen Karten, dann die kleinen. Wie viele Stiche macht ihr in dieser Farbe?`, side, kind: 'big', opts: numOpts(L, 2, 2),
      good: `Richtig! Nach ${mx} Runden haben die Gegner kein ${SU[s].n} mehr. Dann gewinnen auch die kleinen Karten. Das sind ${L} Stiche, so viele wie die l\u00e4ngere Hand Karten hat.`,
      bad: 'Die hohen Karten holen den Gegnern alle Karten dieser Farbe weg. Danach gewinnt jede Karte der l\u00e4ngeren Hand.' };
  },
  zumKoenig() {
    const s = pick(SUITS), top = Math.random() < .7 ? 'N' : 'S', low = OPP[top], good = top === 'N' ? 'W' : 'O', bad = OPP[good];
    const x = 2 + rnd(5), lo = shuffle([3, 4, 5, 6, 7, 8, 9].filter(v => v !== x)).slice(0, 2).sort((a, b) => b - a);
    const kx = [{ s, r: 13 }, { s, r: x }], small = lo.map(r => ({ s, r }));
    const layout = k => `<div class="lay"><div class="ln">Nord</div>${rowC(top === 'N' ? kx : small)}<div class="ln">S\u00fcd</div>${rowC(top === 'N' ? small : kx)}${k ? `<div class="kpos">Ass ${sy(s)} sitzt bei <b>${SEATN[k]}</b></div>` : ''}</div>`;
    const t = pick([0, 1, 1, 2, 3]);
    if (t === 0) return { q: `${SEATN[top]} hat den K\u00f6nig, aber das Ass haben die Gegner. Von welcher Hand spielst du die erste Karte?`, side: layout(), kind: 'big', opts: [{ h: SEATN[top], ok: false }, { h: SEATN[low], ok: true }], good: `Richtig! Du spielst von ${SEATN[low]} zum K\u00f6nig hin. So muss ${SEATN[good]} vor dem K\u00f6nig legen.`, bad: 'Spiel zum K\u00f6nig hin, also von der anderen Hand.' };
    if (t === 1) {
      const ace = Math.random() < .5;
      return { q: `Du spielst klein von ${SEATN[low]}. ${SEATN[good]} legt ${ace ? 'das Ass' : 'eine kleine Karte'}. Was legst du von ${SEATN[top]}?`, side: layout(), kind: 'cards',
        opts: kx.map(c => ({ h: cimg(c), ok: (c.r === 13) !== ace, why: ace ? 'Das Ass liegt schon. Dein K\u00f6nig w\u00fcrde verlieren. Heb ihn auf, er gewinnt sp\u00e4ter.' : 'Jetzt ist der Moment f\u00fcr den K\u00f6nig! Das Ass kommt nicht mehr vor ihm.' })),
        good: ace ? 'Richtig! Du legst klein und beh\u00e4ltst den K\u00f6nig. Er ist jetzt die h\u00f6chste Karte dieser Farbe.' : `Richtig! ${SEATN[good]} hat klein gelegt, also legst du den K\u00f6nig.` };
    }
    if (t === 2) return { q: 'Wo muss das Ass sitzen, damit dein K\u00f6nig einen Stich macht?', side: layout(), kind: 'big', opts: [{ h: SEATN[good], ok: true }, { h: SEATN[bad], ok: false }], good: `Richtig! Das Ass muss bei ${SEATN[good]} sitzen, also vor dem K\u00f6nig. Dann muss ${SEATN[good]} zuerst legen.`, bad: `Sitzt das Ass bei ${SEATN[bad]}, liegt es hinter dem K\u00f6nig und schnappt ihn sich.` };
    const k = Math.random() < .5 ? good : bad;
    return { q: `Du spielst klein von ${SEATN[low]} zum K\u00f6nig. Macht der K\u00f6nig einen Stich?`, side: layout(k), kind: 'big', opts: [{ h: 'Ja, der K\u00f6nig macht einen Stich', ok: k === good }, { h: 'Nein, das Ass schnappt ihn', ok: k === bad }],
      good: k === good ? `Richtig! Das Ass sitzt bei ${SEATN[good]} vor dem K\u00f6nig. Legt ${SEATN[good]} das Ass, bleibst du klein. Legt ${SEATN[good]} klein, gewinnt der K\u00f6nig sofort.` : `Richtig, leider! Das Ass sitzt bei ${SEATN[bad]} hinter dem K\u00f6nig.`,
      bad: `Schau, wo das Ass sitzt: Vor dem K\u00f6nig (bei ${SEATN[good]}) klappt es, dahinter nicht.` };
  },
  trumpfZiehen() {
    const s = pick(SUITS), t = rnd(3);
    if (t === 0) {
      const a = 4 + rnd(2), b = 8 + rnd(3) - a, cs = shuffle(Array.from({ length: 13 }, (_, i) => i + 2)).slice(0, a + b), opp = 13 - a - b;
      const n = cs.slice(0, b).sort((x, y) => y - x), m = cs.slice(b).sort((x, y) => y - x);
      return { q: `${SU[s].n} ${sy(s)} ist Trumpf. Wie viele Tr\u00fcmpfe haben die Gegner?`, side: `<div class="lbl">Dein Partner</div>${rowC(n.map(r => ({ s, r })))}<div class="lbl">Du</div>${rowC(m.map(r => ({ s, r })))}`, kind: 'big',
        opts: numOpts(opp, 1, 2), good: `Richtig! Ihr habt zusammen ${a + b} Tr\u00fcmpfe. 13 minus ${a + b} sind ${opp}.`, bad: 'Z\u00e4hl eure Tr\u00fcmpfe zusammen und zieh sie von 13 ab.' };
    }
    if (t === 1) {
      const ours = 8 + rnd(2), opp = 13 - ours, r = 1 + rnd(2), left = opp - 2 * r;
      return { q: `${SU[s].n} ${sy(s)} ist Trumpf, und ihr habt zusammen ${ours} Tr\u00fcmpfe. Du spielst ${r === 1 ? 'eine Runde' : 'zwei Runden'} Trumpf. Beide Gegner bedienen jedes Mal. Wie viele Tr\u00fcmpfe haben die Gegner jetzt noch?`, kind: 'big',
        opts: [0, 1, 2, 3, 4].map(v => ({ h: String(v), ok: v === left })), good: `Richtig! Die Gegner hatten ${opp} Tr\u00fcmpfe, ${2 * r} davon sind gespielt. ${left ? `Es ${left === 1 ? 'ist noch 1' : 'sind noch ' + left} drau\u00dfen.` : 'Jetzt haben sie keinen mehr.'}`,
        bad: `Die Gegner haben am Anfang 13 minus ${ours} Tr\u00fcmpfe. In jeder Runde legen sie zusammen zwei davon.` };
    }
    const o = pick(SUITS.filter(x => x !== s)), k = pick([0, 0, 2, 3]);
    return { q: `${SU[s].n} ${sy(s)} ist Trumpf. Du bist am Ausspiel und hast hohe Tr\u00fcmpfe und dazu das ${SU[o].n}-Ass. Die Gegner haben ${k ? `noch ${k} Tr\u00fcmpfe` : 'keinen Trumpf mehr'}. Was spielst du?`, kind: 'big',
      opts: [{ h: 'Einen hohen Trumpf', ok: k > 0 }, { h: `Das ${SU[o].n}-Ass`, ok: k === 0 }],
      good: k ? 'Richtig! Erst holst du den Gegnern die Tr\u00fcmpfe weg. Dann kann niemand mehr dein Ass stechen.' : 'Richtig! Die Gegner haben keinen Trumpf mehr. Jetzt sind deine hohen Karten sicher, und deine Tr\u00fcmpfe hebst du dir auf.',
      bad: k ? 'Vorsicht: Hat ein Gegner diese Farbe nicht, sticht er dein Ass. Zieh erst die Tr\u00fcmpfe.' : 'Die Gegner haben keinen Trumpf mehr. Noch mehr Trumpf zu spielen bringt nichts.' };
  },
  kurzPunkte() {
    const T = pick(SUITS), val = n => [3, 2, 1][n] || 0, ex = h => SUITS.filter(s => s !== T).reduce((t, s) => t + val(len(h, s)), 0);
    const h = until(() => deal().S, x => len(x, T) >= 3 && len(x, T) <= 5 && (ex(x) > 0 || Math.random() < .15)), e = ex(h);
    const parts = SUITS.filter(s => s !== T && len(h, s) <= 2).map(s => `${SU[s].n}: ${len(h, s) === 0 ? 'keine Karte, 3 Punkte' : len(h, s) === 1 ? '1 Karte, 2 Punkte' : '2 Karten, 1 Punkt'}`);
    return { q: `Ihr habt einen Fit in ${SU[T].n} ${sy(T)}. Wie viele Extrapunkte bekommst du f\u00fcr deine kurzen Farben?`, side: fan(h), kind: 'big', wide: true, opts: numOpts(e, 0, 2),
      good: e ? `Richtig! ${parts.join('. ')}. Das ${e === 1 ? 'ist 1 Extrapunkt' : 'sind ' + e + ' Extrapunkte'}.` : 'Richtig! Du hast keine kurze Farbe, also gibt es keine Extrapunkte.',
      bad: `Schau dir die drei anderen Farben an, nicht ${SU[T].n}: 2 Karten z\u00e4hlen 1 Punkt, 1 Karte z\u00e4hlt 2 Punkte, keine Karte z\u00e4hlt 3 Punkte.` };
  },
  ausspiel() {
    const s = pick(SUITS), seq = Math.random() < .55; let rs;
    if (seq) { const top = pick([14, 13, 12, 11]); rs = [top, top - 1, ...shuffle([2, 3, 4, 5, 6, 7, 8].filter(v => v < top - 2)).slice(0, 2).sort((a, b) => b - a)] }
    else { const top = pick([13, 12]); rs = [top, ...until(() => shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3).sort((a, b) => b - a), r => r[0] - r[1] >= 2)] }
    const want = seq ? rs[0] : rs[3], nm = r => RN[r] || r;
    return { q: `Du bist Gegenspieler und spielst ${SU[s].n} ${sy(s)} aus. Welche Karte nimmst du?`, kind: 'cards',
      opts: rs.map((r, i) => ({ h: cimg({ s, r }), ok: r === want, why: seq ? (i === 1 ? 'Fast! Von zwei hohen Nachbarn spielst du die obere. So wei\u00df dein Partner, dass du die n\u00e4chste auch hast.' : 'Du hast zwei hohe Nachbarn. Spiel die obere davon aus.') : (i === 0 ? 'Die hohe Karte steht allein. Heb sie auf und spiel klein.' : 'Fast! Ohne zwei hohe Nachbarn spielst du deine kleinste Karte.') })),
      good: seq ? `Richtig! ${nm(rs[0])} und ${nm(rs[1])} sind Nachbarn. Du spielst die obere aus.` : 'Richtig! Ohne zwei hohe Nachbarn spielst du klein aus deiner langen Farbe.' };
  },
  zweiterDritter() {
    const seats = duSeats(), s = pick(SUITS), third = Math.random() < .5, hi = pick(third ? [14, 13, 12] : [13, 12]);
    const lows = shuffle([2, 3, 4, 5, 6, 7, 8, 9]), mine = [hi, ...lows.slice(0, 2).sort((a, b) => b - a)], lead = third ? 'N' : 'O';
    const cards = third ? { N: { s, r: lows[2] }, O: { s, r: lows[3] } } : { O: { s, r: lows[2] } }, nm = d => P[seats[d]].n;
    const want = third ? hi : mine[2];
    return { q: third ? `${nm('N')} ist ${partnerOf(seats.N)} und spielt eine kleine Karte aus. ${nm('O')} legt auch klein. Du bist als Dritter dran. Welche Karte legst du?` : `${nm('O')} sitzt rechts von dir und spielt eine kleine Karte aus. Du bist als Zweiter dran. Welche Karte legst du?`,
      side: trickTable(cards, lead, null, seats), kind: 'cards',
      opts: mine.map((r, i) => ({ h: cimg({ s, r }), ok: r === want, why: third ? 'Als Dritter legst du hoch. Sonst gewinnen die Gegner den Stich ganz billig.' : (i === 0 ? `Als Zweiter legst du klein. Heb dir die hohe Karte auf, ${nm('N')} kommt ja noch dran.` : 'Fast! Leg deine kleinste Karte.') })),
      good: third ? `Richtig! Dritter hoch. So hilfst du ${nm('N')}, und ${nm('W')} muss noch h\u00f6her legen, um zu gewinnen.` : `Richtig! Zweiter klein. ${nm('N')} kommt nach ${nm('W')} noch dran und kann den Stich holen.` };
  },
  meister(i) {
    return GEN[pick(['punkteStiche', 'gegnerKarten', 'laenge', 'zumKoenig', 'trumpfZiehen', 'kurzPunkte', 'ausspiel', 'zweiterDritter', 'schnitt', 'sicher', 'sterne'])](i, {});
  },
  sterne() {
    const lvl = pick([1, 2, 3, 3, 4, 4, 5, 6]), st_ = lvl === 6 ? pick(['S', 'H', 'SA']) : lvl >= 4 ? (lvl === 4 ? pick(['S', 'H']) : pick(['C', 'D'])) : lvl === 3 ? pick(['SA', 'C', 'D', 'H']) : pick(['S', 'H', 'D', 'C', 'SA']);
    const b = lvl + st_, need = lvl + 6, made = Math.min(13, need + pick([-2, -1, 0, 0, 1, 1, 2])), ok = made >= need;
    const game = lvl === 6 ? 5 : (lvl >= 5 || (lvl === 4 && 'SH'.includes(st_)) || (lvl === 3 && st_ === 'SA')) ? 3 : 1;
    const kind = lvl === 6 ? 'Kleinschlemm' : game === 3 ? 'Vollspiel' : 'Teilspiel';
    if (ok) return { q: `Ihr spielt ${bidH(b)} und macht ${made} Stiche. Wie viele Sterne bekommt ihr?`, kind: 'big', opts: [0, 1, 3, 5].map(v => ({ h: '\u2605 ' + v, ok: v === game })), good: `Richtig! ${bidH(b)} ist ein ${kind} und erf\u00fcllt: ${game} Stern${game > 1 ? 'e' : ''}.${made > need ? ` Dazu ${made - need > 1 ? (made - need) + ' Extrapunkte f\u00fcr die \u00dcberstiche' : '1 Extrapunkt f\u00fcr den \u00dcberstich'}.` : ''}`, bad: `Ihr braucht ${need} Stiche und habt ${made}. Teilspiel 1 Stern, Vollspiel 3, Kleinschlemm 5.` };
    return { q: `Ihr spielt ${bidH(b)}, macht aber nur ${made} Stiche. Wie viele Sterne bekommen die Gegner?`, kind: 'big', opts: [0, 1, 2, 3].map(v => ({ h: '\u2605 ' + v, ok: v === need - made })), good: `Richtig! Euch ${need - made > 1 ? 'fehlen ' + (need - made) + ' Stiche' : 'fehlt 1 Stich'}, daf\u00fcr bekommen die Gegner ${need - made} Stern${need - made > 1 ? 'e' : ''}.`, bad: `Ihr braucht ${need} Stiche. F\u00fcr jeden fehlenden Stich bekommen die Gegner einen Stern.` };
  },
  abschluss(i) {
    const k = pick(['farbe', 'karte', 'stich', 'stichT', 'werAus', 'wert', 'hcp', 'miniBridge', 'trumpfSA', 'vollspiel', 'stichzahl', 'sicher', 'gebotStiche', 'eroeffnen', 'antwort', 'schnitt', 'sterne']);
    return k === 'stichT' ? GEN.stich(i, { trump: true }) : GEN[k](i, {});
  }
};
// Nord/S\u00fcd-Bl\u00e4tter als Farbtabelle
function nsTable(d, pts, a = 'Nord', b = 'S\u00fcd') {
  return `<table class="ns"><tr><th></th><th>${a}${pts ? ` \u00b7 ${hcp(d.N)} P` : ''}</th><th>${b}${pts ? ` \u00b7 ${hcp(d.S)} P` : ''}</th></tr>${SORT.map(s => `<tr><td class="sym">${sy(s)}</td><td>${ranks(d.N, s)}</td><td>${ranks(d.S, s)}</td></tr>`).join('')}</table>`;
}
function BIDS() { const a = []; for (let l = 1; l <= 7; l++) for (const s of ['C', 'D', 'H', 'S', 'SA']) a.push(l + s); return a }
function openBid(h) {
  const p = hcp(h); if (p < 12) return 'Pass';
  if (balanced(h) && p >= 15 && p <= 17) return '1SA';
  const s = len(h, 'S'), he = len(h, 'H'); if (Math.max(s, he) >= 5) return s >= he ? '1S' : '1H';
  const c = len(h, 'C'), d = len(h, 'D'); return d > c ? '1D' : c > d ? '1C' : c === 3 ? '1C' : '1D';
}
function openWhy(h, b) {
  const p = hcp(h);
  if (b === 'Pass') return `Mit ${p} Punkten wartest du. Er\u00f6ffnen erst ab 12 Punkten.`;
  if (b === '1SA') return `${p} Punkte und ein gleichm\u00e4\u00dfiges Blatt: Das ist 1SA.`;
  if (b === '1S' || b === '1H') return `Du hast ${len(h, b[1])} ${SU[b[1]].n}. F\u00fcnf in einer Oberfarbe, das sagen wir gleich.`;
  return `Keine f\u00fcnf Pik oder Coeur, also die l\u00e4ngere Unterfarbe: ${len(h, 'C')} Treff und ${len(h, 'D')} Karo. ${len(h, 'C') === len(h, 'D') ? (len(h, 'C') === 3 ? 'Bei 3\u20133 Treff.' : 'Bei 4\u20134 Karo.') : ''}`;
}
function answerBid(h, M) {
  const p = hcp(h), sup = len(h, M);
  if (p < 6) return 'Pass';
  if (sup >= 3) return p <= 10 ? '2' + M : p <= 12 ? '3' + M : '4' + M;
  if (p > 10) return null;                              // zu schwer f\u00fcr diesen Kurs
  if (M === 'H' && len(h, 'S') >= 4) return '1S';
  return '1SA';
}
function ansWhy(h, M, b) {
  const p = hcp(h), sup = len(h, M);
  if (b === 'Pass') return `Mit ${p} Punkten sagst du Pass. Antworten erst ab 6 Punkten.`;
  if (b === '1S') return `Kein Fit in Coeur, aber du hast ${len(h, 'S')} Pik. Eine eigene Vierer-Farbe nennst du auf der Einer-Stufe.`;
  if (b === '1SA') return `${sup ? 'Nur ' + sup : 'Kein'} ${SU[M].n}, also kein Fit. Mit ${p} Punkten sagst du 1SA.`;
  return `Du hast ${sup} ${SU[M].n}, das ist ein Fit! Mit ${p} Punkten hebst du auf ${b[0]}.`;
}

/* ---------- \u00dcbungs-Ablauf ---------- */
function runMC(ex, idx) {
  const n = ex.n; let i = 0, ok = 0, tried = false;
  const round = () => {
    if (i >= n) return summary(ex, idx, ok, n);
    const r = GEN[ex.kind](i, ex);
    $('#stage').innerHTML = `<div class="panel q3 ${r.wide ? 'wide' : ''}">
      <div class="qa"><h3>${ex.t} <small>${i + 1} von ${n}</small></h3><div class="q">${r.q}</div></div>
      <div class="side ${r.side ? '' : 'deco'}">${r.side || `<img class="fig" src="kids/img/${pick(KEYS)}.webp" alt="">`}</div>
      <div class="act"><div class="opts k-${r.kind}">${r.opts.map((o, j) => `<button class="opt" style="--i:${j}" data-j="${j}">${o.h}</button>`).join('')}</div>
      ${say('Lass dir Zeit und schau genau hin.')}${meter(i, n)}<div id="go"></div></div></div>`;
    $$('.opt').forEach(b => b.onclick = () => {
      const o = r.opts[+b.dataset.j];
      if (o.ok) {
        if (!tried) { ok++; addNut(b) } else snd('ok');
        $$('.opt').forEach(x => x.disabled = true); b.classList.add('right');
        setSay(r.good || 'Richtig!', 'good'); i++; tried = false;
        const m = $$('.meter i')[i - 1]; if (m) m.classList.add('on');
        $('#go').innerHTML = `<button class="btn" id="nx">${i >= n ? 'Fertig' : 'Weiter'}</button>`; $('#nx').onclick = round; $('#nx').focus({ preventScroll: true });
      } else { tried = true; snd('bad'); b.disabled = true; b.classList.add('wrong', 'shake'); setSay(o.why || r.bad || 'Noch nicht. Versuch es noch einmal.', 'bad') }
    });
  };
  round();
}
function summary(ex, idx, ok, n, o = {}) {
  doneEx(idx); drawTabs();
  const last = idx === L.ex.length - 1, rate = o.rate || (ok === n ? 3 : ok / n >= .6 ? 2 : 1);
  const cols = ['#ffc83d', '#e23a4a', '#2f6fe0', '#2e9a5e', '#f08a12'];
  const conf = rate > 1 && !calm() ? Array.from({ length: rate === 3 ? 44 : 22 }, (_, j) => `<i class="cf" style="left:${rnd(100)}%;background:${cols[j % 5]};animation-delay:${rnd(700)}ms;--r:${rnd(720) - 360}deg"></i>`).join('') : '';
  const msg = o.msg || `Geschafft! ${ok} von ${n} beim ersten Versuch richtig.${ok === n ? ' Alles richtig, super!' : rate === 2 ? ' Das war schon richtig gut.' : ' Probier es ruhig noch einmal, dann klappt es besser.'}`;
  $('#stage').innerHTML = `<div class="panel done">${conf}<div><h3>${ex.t}</h3>
    ${say(msg, 'good')}${o.msg ? '' : meter(n, n)}
    <div class="row-btn"><button class="btn" id="nx">${L.practice ? 'Andere \u00dcbung w\u00e4hlen' : last ? 'Lektion abschlie\u00dfen' : 'N\u00e4chste \u00dcbung'}</button><button class="again" id="ag">${o.again || 'Noch einmal'}</button></div>
  </div><div class="side basket"><div class="rate" aria-label="${rate} von 3 N\u00fcssen">${[0, 1, 2].map(j => `<svg class="${j < rate ? 'got' : ''}" style="--i:${j}" viewBox="0 0 32 32"><use href="#nut"/></svg>`).join('')}</div><div class="big">${ok}/${n}</div><div class="lbl">${o.lbl || 'beim ersten Versuch richtig'}</div></div></div>`;
  snd('win');
  $('#nx').onclick = () => { if (L.practice) location.hash = '#ueben'; else { cur = last ? 'end' : idx + 1; go() } };
  $('#ag').onclick = () => go();
}
function runStimmt(ex, idx) {
  const S = ex.items; let i = 0, ok = 0;
  const round = (msg, mood) => {
    if (i >= S.length) return summary(ex, idx, ok, S.length);
    $('#stage').innerHTML = `<div class="panel"><div><h3>${ex.t} <small>${i + 1} von ${S.length}</small></h3>
      <div class="q">\u201e${S[i][0]}\u201c</div>
      <div class="thumbs"><button class="yes" data-v="1"><svg><use href="#up"/></svg>Stimmt</button><button class="no" data-v="0"><svg style="transform:scaleY(-1)"><use href="#up"/></svg>Stimmt nicht</button></div>
      ${say(msg || '\u00dcberleg kurz, was Brunton erkl\u00e4rt hat.', mood)}${meter(i, S.length)}
    </div><div class="side deco"><img class="fig" src="kids/img/brunton.webp" alt="Brunton"></div></div>`;
    $$('.thumbs button').forEach(b => b.onclick = () => { const r = +b.dataset.v === S[i][1], at = b.getBoundingClientRect(); if (r) { ok++; addNut(at) } else snd('bad'); const w = S[i][2]; i++; round((r ? 'Richtig! ' : 'Leider nicht. ') + w, r ? 'good' : 'bad') });
  };
  round();
}
function runSort(ex, idx) {
  let i = 0, ok = 0;
  const round = () => {
    if (i >= ex.n) return summary(ex, idx, ok, ex.n);
    const mixed = i >= 2;
    const cards = mixed ? shuffle(deck()).slice(0, 6) : (s => shuffle(Array.from({ length: 13 }, (_, k) => ({ s, r: k + 2 }))).slice(0, 5))(pick(SUITS));
    const order = mixed ? sortHand(cards) : cards.slice().sort((a, b) => b.r - a.r);
    let k = 0, fault = false;
    $('#stage').innerHTML = `<div class="panel one"><div><h3>${ex.t} <small>${i + 1} von ${ex.n}</small></h3>
      <div class="q">${mixed ? 'Sortier das Blatt: Pik, Coeur, Karo, Treff, und jede Farbe von hoch nach niedrig. Tipp die Karten der Reihe nach an.' : 'Tipp die Karten von der h\u00f6chsten zur niedrigsten an.'}</div>
      <div class="row pool">${cards.map((c, j) => `<button class="cbtn fc" style="--i:${j}" data-j="${j}">${cimg(c)}</button>`).join('')}</div>
      <div class="lbl">Dein Blatt</div><div class="row dest" id="dest"></div>
      ${say(mixed ? 'Zuerst alle Pik, dann Coeur, dann Karo, dann Treff.' : 'Ganz oben steht das Ass.')}${meter(i, ex.n)}<div id="go"></div></div></div>`;
    $$('.pool .cbtn').forEach(b => b.onclick = () => {
      const c = cards[+b.dataset.j];
      if (same(c, order[k])) { k++; b.remove(); $('#dest').insertAdjacentHTML('beforeend', cimg(c)); if (k === order.length) { if (!fault) { ok++; addNut($('#dest')) } else snd('ok'); i++; setSay(fault ? 'Fertig sortiert!' : 'Perfekt sortiert!', 'good'); $('#go').innerHTML = `<button class="btn" id="nx">${i >= ex.n ? 'Fertig' : 'Weiter'}</button>`; $('#nx').onclick = round } }
      else { fault = true; snd('bad'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); setSay(mixed && c.s !== order[k].s ? `Erst kommen alle ${SU[order[k].s].n}-Karten.` : 'Such die h\u00f6chste Karte, die noch \u00fcbrig ist.', 'bad') }
    });
  };
  round();
}
const shakeEl = el => { if (el) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake') } };
// Figuren an den Tisch setzen. Die Sitzordnung wird jede Runde neu gelost, auswendig lernen hilft hier nicht.
function runSeats(ex, idx) {
  const per = ex.hard ? 3 : 2, N = k => P[k].n;
  let round = 1, seat = {}, fresh = {}, tgt = {}, info = {}, got = 0, sel = null;
  const setup = () => {
    const s = newSeats(); seat = {}; fresh = {}; tgt = {}; sel = null; CW.forEach(d => tgt[s[d]] = d);
    if (ex.hard) { const g = pick(CW); info = { g: s[g], p: s[OPP[g]], l: s[next(g)], r: s[OPP[next(g)]] }; seat[info.g] = g }
    else { const a = pick(['N', 'S']), b = pick(['O', 'W']); info = { a: s[a], a2: s[OPP[a]], b: s[b], b2: s[OPP[b]] }; seat[info.a] = a; seat[info.b] = b }
    KEYS.forEach(k => fresh[k] = 1); render();
  };
  const ann = () => ex.hard
    ? `${N(info.g)} sitzt im ${DIR[tgt[info.g]]}. ${N(info.p)} spielt mit ${N(info.g)} zusammen. ${N(info.l)} sitzt links von ${N(info.g)}. F\u00fcr ${N(info.r)} bleibt der letzte Platz.`
    : `${N(info.a)} sitzt im ${DIR[tgt[info.a]]}, ${N(info.b)} im ${DIR[tgt[info.b]]}. ${N(info.a2)} spielt mit ${N(info.a)} zusammen, ${N(info.b2)} mit ${N(info.b)}.`;
  const render = () => {
    const free = KEYS.filter(k => !seat[k]);
    $('#stage').innerHTML = `<div class="panel q3"><div class="qa"><h3>${ex.t} <small>Runde ${round} von ${ex.n}</small></h3><div class="ann">${ann()}</div>
      <p class="how">Zieh jede Figur auf ihren Platz. Du kannst auch erst die Figur und dann den Platz antippen.</p>
      <div class="tray" id="tray">${free.map(k => `<button class="tok" data-k="${k}" aria-label="${P[k].n}">${tok(k)}</button>`).join('')}</div></div>
      <div class="act">${say(free.length ? 'Tipp: Wer zusammenspielt, sitzt sich gegen\u00fcber.' : 'Super, alle sitzen richtig!', free.length ? '' : 'good')}${meter(per - free.length, per)}<div id="go"></div>
    </div><div class="tbl side"><div class="felt">${compass()}</div>${CW.map(d => { const k = KEYS.find(x => seat[x] === d); return `<button class="seat ${d}" data-d="${d}" aria-label="Platz ${DIR[d]}">${k ? tok(k) : ''}<span class="lab">${SEATN[d]}</span></button>` }).join('')}</div></div>`;
    if (!free.length) {
      $('#go').innerHTML = `<button class="btn" id="nx">${round < ex.n ? 'N\u00e4chste Runde' : 'Fertig'}</button>`;
      $('#nx').onclick = () => { if (round < ex.n) { round++; setup() } else summary(ex, idx, got, ex.n * per) };
    }
    bind();
  };
  const place = (k, d) => {
    if (KEYS.some(x => seat[x] === d)) return setSay('Da sitzt schon jemand. Such einen freien Platz.', 'bad');
    if (tgt[k] === d) { seat[k] = d; const was = fresh[k]; render(); if (was) { got++; addNut($(`.seat.${d}`)) } else snd('ok') }
    else {
      fresh[k] = 0; snd('bad'); shakeEl($(`.tok[data-k="${k}"]`));
      const mate = KEYS.find(x => tgt[x] === OPP[tgt[k]]);
      setSay(ex.hard && k === info.l ? `Nicht ganz. ${N(k)} sitzt links von ${N(info.g)}. ${N(info.g)} schaut zur Tischmitte. Links ist der n\u00e4chste Platz im Uhrzeigersinn.`
        : ex.hard && k === info.r ? `Setz zuerst ${N(info.p)} und ${N(info.l)} hin. Dann bleibt f\u00fcr ${N(k)} nur noch ein Platz.`
        : `Nicht ganz. ${N(k)} spielt mit ${N(mate)} zusammen. Schau, wo ${N(mate)} sitzt, und nimm den Platz gegen\u00fcber.`, 'bad');
    }
  };
  const bind = () => {
    $$('#tray .tok').forEach(b => b.addEventListener('pointerdown', e => {
      e.preventDefault(); const k = b.dataset.k; let moved = false, ghost = null; const sx = e.clientX, sy_ = e.clientY;
      const hit = ev => document.elementFromPoint(ev.clientX, ev.clientY)?.closest('.seat');
      const mv = ev => {
        if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy_) > 8) { moved = true; ghost = b.cloneNode(true); ghost.classList.add('drag'); document.body.appendChild(ghost); b.style.opacity = .3 }
        if (ghost) { ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px'; $$('.seat').forEach(s => s.classList.remove('hot')); hit(ev)?.classList.add('hot') }
      };
      const up = ev => {
        removeEventListener('pointermove', mv); removeEventListener('pointerup', up);
        if (ghost) { ghost.remove(); b.style.opacity = ''; const s = hit(ev); $$('.seat').forEach(x => x.classList.remove('hot')); if (s) place(k, s.dataset.d) }
        else { sel = sel === k ? null : k; $$('#tray .tok').forEach(x => x.classList.toggle('sel', x.dataset.k === sel)); if (sel) setSay(`Und jetzt tipp den Platz f\u00fcr ${P[k].n} an.`) }
      };
      addEventListener('pointermove', mv); addEventListener('pointerup', up);
    }));
    $$('.seat').forEach(s => s.addEventListener('click', () => { if (sel) place(sel, s.dataset.d) }));
  };
  setup();
}
// Karten austeilen: das Kind tippt reihum den Platz an, der die n\u00e4chste Karte bekommt.
function runDeal(ex, idx) {
  const NEED = 8; let round = 0, got = 0;
  const start = () => {
    if (round >= ex.n) return summary(ex, idx, got, ex.n);
    const seats = newSeats(), g = pick(CW), G = P[seats[g]].n, cnt = { N: 0, O: 0, S: 0, W: 0 }; let k = 0, exp = next(g), fault = false;
    $('#stage').innerHTML = `<div class="panel q3"><div class="qa"><h3>${ex.t} <small>Runde ${round + 1} von ${ex.n}</small></h3>
      <div class="q">${G} gibt die Karten. Tipp immer den Platz an, der die n\u00e4chste Karte bekommt.</div></div>
      <div class="act">${say('Wer bekommt die erste Karte?')}${meter(0, NEED)}<div id="go"></div></div>
      <div class="tbl side deal"><div class="felt"><span class="pack"><i class="cb"></i><i class="cb"></i><i class="cb"></i></span></div>${CW.map(d => `<button class="seat ${d} ${d === g ? 'glowing' : ''}" data-d="${d}" aria-label="${P[seats[d]].n}, ${SEATN[d]}">${tok(seats[d])}<span class="lab">${d === g ? 'gibt' : SEATN[d]}</span><b class="cnt" hidden>0</b></button>`).join('')}</div></div>`;
    $$('.seat').forEach(b => b.onclick = () => {
      if (k >= NEED) return; const d = b.dataset.d;
      if (d !== exp) { fault = true; snd('bad'); shakeEl(b); return setSay(k === 0 ? `Noch nicht. Die erste Karte bekommt der Spieler links von ${G}. Das ist der n\u00e4chste Platz im Uhrzeigersinn.` : 'Noch nicht. Es geht im Uhrzeigersinn weiter: Nord, Ost, S\u00fcd, West und wieder Nord.', 'bad') }
      cnt[d]++; k++; exp = next(exp); const c = b.querySelector('.cnt'); c.hidden = false; c.textContent = cnt[d]; b.classList.remove('got'); void b.offsetWidth; b.classList.add('got'); $$('.meter i')[k - 1].classList.add('on');
      if (k < NEED) { snd('tick'); if (k === 1) setSay('Richtig! Und jetzt immer weiter im Uhrzeigersinn.', 'good'); else if (k === 4) setSay('Eine Runde ist fertig. Der Geber bekommt immer die letzte Karte der Runde.', 'good'); return }
      round++; if (!fault) { got++; addNut(b) } else snd('ok');
      setSay(`${fault ? 'Geschafft!' : 'Perfekt!'} So geht es immer weiter im Kreis, bis jeder 13 Karten hat.`, 'good');
      $('#go').innerHTML = `<button class="btn" id="nx">${round >= ex.n ? 'Fertig' : 'N\u00e4chste Runde'}</button>`; $('#nx').onclick = start;
    });
  };
  start();
}

/* ---------- Spielen: Stichspiel und Mini-Bridge ---------- */
let playId = 0;
const pause = ms => new Promise(r => setTimeout(r, calm() ? Math.min(ms, 200) : ms));
const HINT = {
  trumpf: () => 'Zieh zuerst die Tr\u00fcmpfe der Gegner. Spiel einen hohen Trumpf.',
  hoch: c => `${cname(c)} ist die h\u00f6chste ${SU[c.s].n}-Karte, die noch im Spiel ist. Sie gewinnt sicher.`,
  zumPartner: c => `Spiel eine kleine ${SU[c.s].n}-Karte. Gegen\u00fcber liegt die h\u00f6chste Karte dieser Farbe.`,
  folge: () => 'Du hast zwei hohe Karten nebeneinander. Spiel die obere aus.',
  lang: c => `Spiel deine l\u00e4ngste Farbe an. Das ist ${SU[c.s].n}. Nimm eine kleine Karte.`,
  partner: () => 'Dein Team gewinnt diesen Stich schon. Leg eine kleine Karte.',
  gewinn: () => 'Mit dieser Karte gewinnst du den Stich. Nimm immer die kleinste, die reicht.',
  klein: () => 'Diesen Stich kannst du nicht gewinnen. Gib deine kleinste Karte.',
  dritte: () => 'Leg eine hohe Karte. Dann m\u00fcssen die Gegner noch h\u00f6her legen.',
  zweite: () => 'Als Zweiter legst du meistens eine kleine Karte.',
  stechen: () => 'Du hast die Farbe nicht mehr. Stich mit einem kleinen Trumpf!',
  abwerfen: () => 'Du kannst nicht bedienen. Wirf eine kleine Karte ab, die du nicht brauchst.'
};
function runPlay(ex, idx) {
  const id = ++playId, live = () => id === playId;
  const seats = duSeats(), coach = seats.coach, nm = d => P[seats[d]].n, mini = ex.mini || 0, stage = $('#stage');
  // eine Frage vor dem Spiel; liefert die gew\u00e4hlte richtige Antwort
  const ask = (q, opts, good, bad, side, kind = 'big') => new Promise(res => {
    let tried = false;
    stage.innerHTML = `<div class="panel q3 wide"><div class="qa"><h3>${ex.t}</h3><div class="q">${q}</div></div><div class="side">${side}</div>
      <div class="act"><div class="opts k-${kind}">${opts.map((o, j) => `<button class="opt" style="--i:${j}" data-j="${j}">${o.h}</button>`).join('')}</div>${say('Schau genau hin.', '', coach)}<div id="go"></div></div></div>`;
    $$('.opt').forEach(b => b.onclick = () => {
      const o = opts[+b.dataset.j];
      if (!o.ok) { tried = true; snd('bad'); b.disabled = true; b.classList.add('wrong', 'shake'); return setSay(o.why || bad, 'bad') }
      if (!tried) addNut(b); else snd('ok');
      $$('.opt').forEach(x => x.disabled = true); b.classList.add('right'); setSay(typeof good === 'function' ? good(o) : good, 'good');
      $('#go').innerHTML = '<button class="btn" id="nx">Weiter</button>'; $('#nx').onclick = () => res(o); $('#nx').focus({ preventScroll: true });
    });
  });
  (async () => {
    let cfg, need, goalSide = 'NS', intro, game = false;
    if (mini) {
      const wantNS = ex.defend ? false : ex.ns ? true : Math.random() < .7;
      const d = until(() => PLAY.miniDeal(wantNS), x => !ex.fit || !!PLAY.contract(x.hands, x.declarer).trump, 60), pts = d.pts, nsSum = pts.N + pts.S;
      await ask('Du sitzt im S\u00fcden. Z\u00e4hl zuerst deine Punkte. Wie viele hast du?', numOpts(pts.S, 0, 3), `Richtig, ${pts.S} Punkte!`, 'Z\u00e4hl die Figuren einzeln: Ass 4, K\u00f6nig 3, Dame 2, Bube 1.', fan(d.hands.S)); if (!live()) return;
      const ptab = tableTok(seats, null, true, Object.fromEntries(CW.map(x => [x, pts[x] + ' P'])));
      await ask(`Alle sagen ihre Punkte an. Du spielst mit ${nm('N')} zusammen. Welches Paar hat mehr Punkte und spielt?`, [{ h: `Wir: du und ${nm('N')}`, ok: d.ns }, { h: `Die anderen: ${nm('W')} und ${nm('O')}`, ok: !d.ns }],
        `Richtig! Ihr habt zusammen ${nsSum} Punkte, die anderen haben ${40 - nsSum}.`, 'Z\u00e4hl die Punkte der Partner zusammen. Das Paar mit mehr Punkten spielt.', ptab); if (!live()) return;
      await ask('Wer wird Alleinspieler?', seatOpts(seats, d.declarer), `Richtig! ${d.declarer === 'S' ? 'Du hast' : nm(d.declarer) + ' hat'} in ${d.ns ? 'eurem' : 'diesem'} Paar mehr Punkte.`,
        'Such erst das st\u00e4rkere Paar. Darin wird Alleinspieler, wer mehr Punkte hat.', ptab, 'tok'); if (!live()) return;
      const k = PLAY.contract(d.hands, d.declarer); let trump = null; need = 7;
      if (mini >= 2) {
        trump = k.trump; game = k.game;
        if (d.declarer === 'S') {
          const both = nsTable(d.hands, true, nm('N'), 'Du');
          const o = await ask(`${nm('N')} wird Dummy und legt die Karten offen hin. Z\u00e4hl in jeder Farbe eure Karten zusammen. Gibt es eine Trumpffarbe?`,
            [...SUITS.map(s => ({ h: `Trumpf ${sy(s)}`, ok: k.fits.includes(s), s })), { h: 'Sans Atout', ok: !k.fits.length, s: null }],
            x => x.s ? `Richtig! In ${SU[x.s].n} habt ihr zusammen ${len(d.hands.N, x.s) + len(d.hands.S, x.s)} Karten. ${SU[x.s].n} wird Trumpf.` : 'Richtig! In keiner Farbe habt ihr zusammen acht Karten. Ihr spielt Sans Atout, also ohne Trumpf.',
            'Acht oder mehr Karten zusammen in einer Farbe machen Trumpf. Sonst spielt ihr Sans Atout.', both); if (!live()) return;
          trump = o.s; const nd = PLAY.need(trump, game);
          await ask(`Ihr habt zusammen ${k.pts} Punkte. Spielt ihr Teilspiel oder Vollspiel?`, [{ h: 'Teilspiel', ok: !game }, { h: 'Vollspiel', ok: game }],
            game ? `Richtig! Ab 25 Punkten spielt ihr Vollspiel. Daf\u00fcr braucht ihr ${nd} Stiche.` : 'Richtig! Unter 25 Punkten reicht ein Teilspiel. Daf\u00fcr braucht ihr 7 Stiche.', 'Ab 25 Punkten zusammen spielt ihr Vollspiel, sonst Teilspiel.', both); if (!live()) return;
        }
        need = PLAY.need(trump, game);
      }
      cfg = { hands: d.hands, trump, leader: d.leader, dummy: d.dummy, declarer: d.declarer }; goalSide = PLAY.side(d.declarer);
      const how = trump ? `mit ${SU[trump].n} als Trumpf` : 'ohne Trumpf';
      intro = d.declarer === 'S' ? `Du spielst das Blatt und brauchst ${need} Stiche ${how}. ${nm(d.leader)} spielt aus. Danach spielst du auch die Karten vom Dummy.`
        : `${nm(d.declarer)} ist ${asp(seats[d.declarer])} und will ${need} Stiche ${how} machen. ${d.leader === 'S' ? 'Du spielst aus.' : nm(d.leader) + ' spielt aus.'} Danach legt ${nm(d.dummy)} die Karten offen hin.`;
    } else {
      const n = ex.cards || 5, trump = ex.trump ? pick(SUITS) : null;
      cfg = { hands: PLAY.deal(n), trump, leader: pick(CW) }; need = (n + 1) >> 1;
      intro = `Du spielst mit ${nm('N')} gegen ${nm('W')} und ${nm('O')}. Jeder hat ${n} Karten${n < 13 ? `, von der ${15 - n} bis zum Ass` : ''}. ${trump ? `Trumpf ist ${SU[trump].n} ${sy(trump)}. ` : ''}Wer mehr Stiche holt, gewinnt.`;
    }
    const g = PLAY.newGame(cfg), weGoal = goalSide === 'NS', mine = d => d === 'S' || (d === 'N' && g.dummy === 'N');   // Pl\u00e4tze, f\u00fcr die das Kind die Karten legt
    const grp = (h, click) => SORT.filter(s => len(h, s)).map(s => `<span class="sg">${h.filter(c => c.s === s).sort((a, b) => b.r - a.r).map(c => click ? `<button class="pc" data-c="${c.s}${c.r}" aria-label="${cname(c)}">${cimg(c)}</button>` : `<span class="pc">${cimg(c)}</span>`).join('')}</span>`).join('');
    const head = d => `<span class="ptok">${tok(seats[d])}</span><span class="pnm"><b>${nm(d)}</b><small>${SEATN[d]}${g.dummy === d ? ' \u00b7 Dummy' : g.declarer === d && d !== 'S' ? ' \u00b7 ' + asp(seats[d]) : ''}</small></span>`;
    stage.innerHTML = `<div class="panel play" id="ptab">
      <div class="phead"><h3>${ex.t}</h3><div class="pscore"><span class="we">Ihr <b id="sNS">0</b></span><span>Gegner <b id="sOW">0</b></span><span>${weGoal ? `Euer Ziel: ${need} Stiche` : `${nm(g.declarer)} braucht ${need}`}</span>${g.trump ? `<span class="ptr">Trumpf ${sy(g.trump)}</span>` : mini >= 2 ? '<span class="ptr">ohne Trumpf</span>' : ''}</div></div>
      <div class="pfoot">${say(intro, '', coach)}<button class="again" id="hint">Tipp<span class="hl">&nbsp;von ${P[coach].n}</span></button></div>
      <div class="parea"><div class="pp N" id="ppN"></div><div id="pdum"></div><div class="pp W" id="ppW"></div>
        <div class="pfelt">${CW.map(d => `<div class="spot ${d}" id="sp${d}"></div>`).join('')}</div><div class="pp O" id="ppO"></div></div>
      <div class="pme"><div class="pp S" id="ppS"></div><div class="phand ${g.hands.S.length > 9 ? 'full' : ''}" id="hS"></div></div></div>`;
    const draw = () => {
      for (const d of CW) {
        const el = $('#pp' + d); el.innerHTML = head(d) + (d === 'S' || (g.dummy === d && g.dummyOpen) ? '' : `<span class="pcnt"><i class="cb"></i>${g.hands[d].length}</span>`);
        el.classList.toggle('turn', !g.over && g.turn === d);
      }
      const dm = g.dummy && g.dummyOpen ? g.dummy : null; $('#ptab').classList.toggle('dumN', dm === 'N');
      $('#pdum').innerHTML = dm ? `<div class="dlab">${dm === 'N' ? `Dummy: die Karten von ${nm('N')}. Du spielst sie mit.` : `Dummy: die offenen Karten von ${nm(dm)} (${SEATN[dm]})`}</div><div class="phand ${mine(dm) ? (g.total > 9 ? 'full' : '') : 'small'}" id="hD">${grp(g.hands[dm], mine(dm))}</div>` : '';
      $('#hS').innerHTML = grp(g.hands.S, true);
      $('#hS').classList.toggle('act', !g.over && g.turn === 'S'); $('#hD')?.classList.toggle('act', !g.over && mine(g.turn) && g.turn !== 'S');
      $('#sNS').textContent = g.won.NS; $('#sOW').textContent = g.won.OW;
    };
    let wait = null;                                       // wartet auf die Karte des Kindes
    const handOf = seat => seat === 'S' ? $('#hS') : $('#hD');
    const btn = (seat, c) => handOf(seat)?.querySelector(`[data-c="${c.s}${c.r}"]`);
    $('#ptab').addEventListener('click', e => {
      const b = e.target.closest('button.pc'); if (!b || !wait) return;
      const seat = b.closest('#hD') ? g.dummy : 'S', c = { s: b.dataset.c[0], r: +b.dataset.c.slice(1) };
      if (seat !== g.turn) return setSay(g.turn === 'S' ? 'Jetzt ist dein eigenes Blatt dran. Es liegt unten.' : `Jetzt ist der Dummy dran. Tipp oben eine Karte von ${nm('N')} an.`, 'bad');
      const lg = PLAY.legal(g, seat);
      if (!lg.some(x => same(x, c))) {
        snd('bad'); shakeEl(b); lg.forEach(x => btn(seat, x)?.classList.add('ok'));
        return setSay(`${seat === 'S' ? 'Du hast' : 'Der Dummy hat'} noch ${SU[g.trick[0].card.s].n}. Wer die Farbe hat, muss sie legen. Die erlaubten Karten stehen jetzt h\u00f6her.`, 'bad');
      }
      const r = wait; wait = null; r(c);
    });
    $('#hint').onclick = () => { if (!wait) return; const a = PLAY.ai(g, g.turn); $$('.pc.tip').forEach(x => x.classList.remove('tip')); btn(g.turn, a.card)?.classList.add('tip'); setSay(HINT[a.why](a.card)) };
    draw(); if (!calm()) $('#ptab').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    await pause(1600);
    while (!g.over) {
      if (!live()) return;
      const seat = g.turn; let card; draw();
      if (mine(seat)) {
        const lg = PLAY.legal(g, seat), ls = g.trick[0]?.card.s, me = seat === 'S';
        setSay(!ls ? (me ? 'Du spielst aus. Such dir eine Karte aus.' : 'Du spielst vom Dummy aus. Tipp oben eine Karte an.')
          : lg[0].s === ls ? `${me ? 'Du bist dran.' : 'Jetzt ist der Dummy dran.'} ${SU[ls].n} ${sy(ls)} wurde ausgespielt.`
          : `${me ? 'Du hast' : 'Der Dummy hat'} kein ${SU[ls].n}. Du darfst ${g.trump && ls !== g.trump && len(g.hands[seat], g.trump) ? 'stechen oder ' : ''}eine Karte abwerfen.`);
        card = await new Promise(r => { wait = r }); if (!live()) return;
      } else { await pause(g.trick.length ? 750 : 950); if (!live()) return; card = PLAY.ai(g, seat).card }
      const res = PLAY.play(g, seat, card); snd('card'); draw(); $('#sp' + seat).innerHTML = cimg(card);
      if (!res) continue;
      await pause(650); if (!live()) return;
      const we = PLAY.side(res.winner) === 'NS', wc = cname(res.card);
      $('#sp' + res.winner).classList.add('win');
      setSay(res.winner === 'S' ? (res.ruff ? 'Dein Stich! Dein Trumpf schl\u00e4gt die anderen Farben.' : `Dein Stich! ${wc} war die h\u00f6chste Karte.`)
        : res.winner === 'N' ? `Stich f\u00fcr euch! ${mine('N') ? 'Der Dummy' : nm('N')} gewinnt mit ${wc}.`
        : `Der Stich geht an ${nm(res.winner)}. ${res.ruff ? 'Trumpf schl\u00e4gt jede andere Farbe.' : wc + ' war die h\u00f6chste Karte.'}`, we ? 'good' : '');
      if (we) addNut($('#sp' + res.winner));
      $('#sNS').textContent = g.won.NS; $('#sOW').textContent = g.won.OW;
      await pause(1700); if (!live()) return;
      CW.forEach(d => { const s = $('#sp' + d); s.innerHTML = ''; s.classList.remove('win') });
    }
    const we = g.won.NS, they = g.won.OW; let win, msg;
    if (mini) {
      const got = g.won[goalSide], made = got >= need, miss = need - got, star = n => `${n} ${n === 1 ? 'Stern' : 'Sterne'}`;
      if (weGoal) { win = made; msg = made ? `Geschafft! Ihr wolltet ${need} Stiche und habt ${we} gemacht.${ex.stars ? ` Das ${game ? 'Vollspiel' : 'Teilspiel'} bringt euch ${star(game ? 3 : 1)}.` : ''}` : `Schade, es ${miss === 1 ? 'fehlt ein Stich' : 'fehlen ' + miss + ' Stiche'}. Ihr wolltet ${need} und habt ${we}.${ex.stars ? ` Die Gegner bekommen ${star(miss)}.` : ''} Gleich noch einmal?` }
      else { win = !made; msg = made ? `${nm(g.declarer)} hat ${got} Stiche gemacht und das Ziel erreicht. Ihr habt ${we} Stiche geholt. Beim n\u00e4chsten Mal schnappt ihr euch mehr!` : `Stark gespielt! ${nm(g.declarer)} wollte ${need} Stiche und hat nur ${got} geschafft.${ex.stars ? ` Daf\u00fcr bekommt ihr ${star(miss)}.` : ''}` }
    } else { win = we > they; msg = win ? `Gewonnen! Ihr habt ${we} von ${g.total} Stichen geholt.` : `Diesmal waren ${nm('W')} und ${nm('O')} vorn. Ihr habt ${we} von ${g.total} Stichen. Gleich noch einmal?` }
    summary(ex, idx, we, g.total, { msg, rate: win ? 3 : we >= they - 1 ? 2 : 1, lbl: 'Stiche f\u00fcr euer Team', again: 'Noch ein Spiel' });
  })();
}
const RUN = { seats: runSeats, stimmt: runStimmt, sort: runSort, austeilen: runDeal, play: runPlay };

/* ---------- Seiten ---------- */
let cur = 0;
function drawTabs() {
  if (L.practice) return;
  $('#tabs').innerHTML = L.ex.map((e, i) => `<button class="tab" role="tab" aria-selected="${cur === i}" data-t="${i}">${i + 1}. ${e.t}${st.done[L.n]?.[i] ? ' <span class="ok">\u2713</span>' : ''}</button>`).join('')
    + `<button class="tab" role="tab" aria-selected="${cur === 'end'}" data-t="end">Nusskorb</button>`;
}
function endPanel() {
  const all = lessonDone(L), nx = LESSONS[L.n], n = st.nuts[L.n] || 0;
  const nuts = Array.from({ length: Math.min(n, 24) }, (_, j) => `<use class="dn" style="--i:${j}" href="#nut" x="${40 + (j % 8) * 26 + ((j >> 3) % 2) * 10}" y="${92 - (j >> 3) * 20}" width="30" height="30"/>`).join('');
  $('#stage').innerHTML = `<div class="panel"><div><h3>Dein Nusskorb</h3>
    ${say(all ? `Toll gemacht! In dieser Lektion hast du ${n} N\u00fcsse gesammelt.${nx ? ` Weiter geht es mit Lektion ${nx.n}: \u201e${nx.title}\u201c.` : ' Du hast den ganzen Kurs geschafft!'}` : 'Mach erst alle \u00dcbungen, dann zeig ich dir deinen vollen Nusskorb.', all ? 'good' : '')}
    <div class="row-btn">${all && nx ? `<a class="btn" href="#lektion-${nx.n}">Zu Lektion ${nx.n}</a>` : ''}<button class="again" id="reset">Lektion neu starten</button></div>
  </div><div class="side basket"><svg viewBox="0 0 300 190" aria-label="Nusskorb mit ${n} N\u00fcssen">${nuts}<path d="M20 110h260l-26 70H46z" fill="#b9804a"/><path d="M20 110h260" stroke="#8a5a2c" stroke-width="10" stroke-linecap="round"/><path d="M60 130h180M70 152h160" stroke="#8a5a2c" stroke-width="5" stroke-linecap="round"/></svg><div class="big">${n}</div></div></div>`;
  if (all) snd('win');
  $('#reset').onclick = () => { st.nuts[L.n] = 0; st.done[L.n] = {}; save(); showNuts(); cur = 0; go() };
}
function go() {
  playId++; drawTabs();
  if (cur === 'end') return endPanel();
  const ex = L.ex[cur]; (RUN[ex.kind] || runMC)(ex, cur);
}

// Einblenden beim Scrollen
let io = null;
function reveal() {
  const els = $$('.rv'); if (!els.length) return;
  if (calm() || !('IntersectionObserver' in window)) return els.forEach(e => e.classList.add('in'));
  io?.disconnect(); let fired = false;
  const done = el => { el.classList.add('in'); setTimeout(() => { el.classList.remove('rv', 'in'); el.style.removeProperty('--d') }, 950) };
  io = new IntersectionObserver(es => es.forEach(e => { fired = true; if (e.isIntersecting) { done(e.target); io.unobserve(e.target) } }), { threshold: .06 });
  els.forEach(e => io.observe(e));
  setTimeout(() => { if (!fired) els.forEach(done) }, 2500);
}
const suitsIn = t => t.replace(/[\u2660\u2665\u2666\u2663]/g, m => sy({ '\u2660': 'S', '\u2665': 'H', '\u2666': 'D', '\u2663': 'C' }[m]));
const FRIEND = { brunton: 'erkl\u00e4rt alles in Ruhe', freddy: 'probiert alles sofort aus', marie: 'liebt schlaue Tricks', elke: 'merkt sich jede Karte' };
const STCOL = ['#2f6fe0', '#d63346', '#23875a', '#b85c00', '#7a4fd0', '#0b7f8c'];
const floaters = `<div class="floaters" aria-hidden="true"><span style="left:46%;top:9%;--d:0s">\u2660</span><span style="left:60%;top:22%;--d:-2s">\u2665</span><span style="left:88%;top:8%;--d:-4s">\u2666</span><span style="left:74%;top:5%;--d:-1s">\u2663</span></div>`;
const bridgePic = `<svg class="bridge" viewBox="0 0 420 230" role="img" aria-label="Die vier Freunde treffen sich auf einer Br\u00fccke">
  <rect x="70" y="176" width="280" height="26" rx="13" fill="#9fd0f2"/><path d="M100 190q14-10 28 0m36 0q14-10 28 0m36 0q14-10 28 0m36 0q14-10 28 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M40 172Q210 46 380 172" stroke="#96623a" stroke-width="7" fill="none" transform="translate(0,-34)"/>
  ${Array.from({ length: 13 }, (_, i) => { const x = 54 + i * 26, t = (x - 40) / 340, y = (1 - t) * (1 - t) * 172 + 2 * (1 - t) * t * 46 + t * t * 172; return `<path d="M${x} ${y - 34}V${y}" stroke="#96623a" stroke-width="5"/>` }).join('')}
  <path d="M40 172Q210 46 380 172" stroke="#78502a" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M40 168Q210 42 380 168" stroke="#c48c52" stroke-width="8" fill="none" stroke-linecap="round"/>
  <rect x="6" y="160" width="62" height="50" rx="12" fill="#80b05c"/><rect x="352" y="160" width="62" height="50" rx="12" fill="#80b05c"/>
  ${[['brunton', 130, 94], ['freddy', 186, 82], ['marie', 242, 83], ['elke', 296, 97]].map(([k, x, y], i) => `<g class="bt" style="--i:${i}"><circle cx="${x}" cy="${y}" r="27" fill="#fff"/><image href="kids/img/tok-${k}.webp" x="${x - 24}" y="${y - 24}" width="48" height="48" clip-path="url(#cc)"/></g>`).join('')}
  <clipPath id="cc" clipPathUnits="objectBoundingBox"><circle cx=".5" cy=".5" r=".5"/></clipPath><path class="hrt" transform="translate(0,-14)" d="M214 34c-8-12-24-4-18 8 4 8 18 16 18 16s14-8 18-16c6-12-10-20-18-8z" fill="#e23a4a"/></svg>`;

/* ---------- Spielplatz: frei \u00fcben und spielen ---------- */
const PRACTICE = { n: 0, practice: true, ex: [
  { kind: 'play', t: 'Stiche sammeln', cards: 5, game: 1, from: 4, d: 'Ein kurzes Spiel mit 5 Karten. Wer mehr Stiche holt, gewinnt.' },
  { kind: 'play', t: 'Stiche mit Trumpf', cards: 7, trump: true, game: 1, from: 6, d: 'Sieben Karten und eine Superfarbe, die alles schl\u00e4gt.' },
  { kind: 'play', t: 'Mini-Bridge', cards: 13, mini: 2, stars: 1, game: 1, from: 10, d: 'Eine ganze Partie: Punkte z\u00e4hlen, Dummy aufdecken, 13 Stiche spielen.' },
  { kind: 'partner', t: 'Wer spielt zusammen?', n: 6, from: 1 },
  { kind: 'sort', t: 'Karten sortieren', n: 4, from: 2 },
  { kind: 'karte', t: 'Welche Karte ist h\u00f6her?', n: 8, from: 2 },
  { kind: 'farbe', t: 'Welche Farbe ist h\u00f6her?', n: 6, from: 2 },
  { kind: 'oberUnter', t: 'Oberfarbe oder Unterfarbe?', n: 8, from: 2 },
  { kind: 'austeilen', t: 'Karten austeilen', n: 2, from: 3 },
  { kind: 'stich', t: 'Wer gewinnt den Stich?', n: 8, from: 4 },
  { kind: 'spielen', t: 'Welche Karte darfst du legen?', n: 8, from: 5 },
  { kind: 'stich', t: 'Wer gewinnt mit Trumpf?', n: 8, trump: true, from: 6 },
  { kind: 'zaehlen', t: 'Karten mitz\u00e4hlen', n: 6, from: 7 },
  { kind: 'hcp', t: 'Punkte z\u00e4hlen', n: 6, from: 8 },
  { kind: 'miniBridge', t: 'Wer spielt, wer ist Dummy?', n: 8, from: 9 },
  { kind: 'trumpfSA', t: 'Trumpf oder Sans Atout?', n: 6, from: 10 },
  { kind: 'punkteStiche', t: 'Punkte-Leiter: Wie viele Stiche?', n: 6, from: 10 },
  { kind: 'sicher', t: 'Sichere Stiche z\u00e4hlen', n: 8, from: 11 },
  { kind: 'gebotHoeher', t: 'Welches Gebot ist h\u00f6her?', n: 8, from: 12 },
  { kind: 'eroeffnen', t: 'Was er\u00f6ffnest du?', n: 8, from: 13 },
  { kind: 'antwort', t: 'Was antwortest du?', n: 8, from: 14 },
  { kind: 'schnitt', t: 'Der Schnitt', n: 8, from: 15 },
  { kind: 'sterne', t: 'Wie viele Sterne?', n: 6, from: 16 },
  { kind: 'laenge', t: 'Kleine Karten ganz gro\u00df', n: 8, from: 17 },
  { kind: 'zumKoenig', t: 'Zum K\u00f6nig hin spielen', n: 8, from: 18 },
  { kind: 'trumpfZiehen', t: 'Tr\u00fcmpfe ziehen', n: 8, from: 19 },
  { kind: 'kurzPunkte', t: 'Extrapunkte f\u00fcr kurze Farben', n: 6, from: 19 },
  { kind: 'ausspiel', t: 'Welche Karte spielst du aus?', n: 8, from: 20 },
  { kind: 'zweiterDritter', t: 'Zweiter klein, Dritter hoch', n: 8, from: 20 }
] };
const GICON = ['<span class="sp">\u2660</span>', '<span class="he">\u2665</span>', '<svg viewBox="0 0 24 24"><path fill="#ffc83d" d="m12 2 3 6.6 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21.2l1.5-7L2 9.4l7-.8z"/></svg>'];
const ptile = (e, i) => { const l = LESSONS[e.from - 1], did = st.done[0]?.[i];
  return `<a class="ptile rv ${e.game ? 'game' : ''} ${did ? 'done' : ''}" style="--sc:${STCOL[l.stage - 1]}" href="#ueben-${i + 1}">${e.game ? `<span class="gi">${GICON[i]}</span>` : `<span class="av"><img src="kids/img/tok-${l.focus === 'gruppe' ? 'brunton' : l.focus}.webp" alt=""></span>`}<span><b>${e.t}</b>${e.d ? `<em>${e.d}</em>` : ''}<small>${did ? '\u2713 schon gespielt \u00b7 ' : ''}passt ab Lektion ${e.from}</small></span></a>` };
function practiceMenu() {
  L = null;
  const ex = PRACTICE.ex.map((e, i) => [e, i]);
  $('#app').innerHTML = `
  <div class="lhero grp">${floaters}<div class="wrap">
    <div class="txt"><a class="back" href="#start">\u2190 Alle Lektionen</a><span class="tag">\u00dcben und spielen</span><h1>Dein Spielplatz</h1>
      <p>Hier \u00fcbst du, so oft du willst. Spiel mit den vier Freunden echte Stiche, oder trainier, was du im Kurs gelernt hast.</p></div>
    <div class="pic"><img src="kids/img/gruppe.webp" alt=""></div>
  </div></div>
  <section><div class="wrap">
    <div class="head"><div><h2>Spielen</h2><p>Du sitzt mit am Tisch und spielst deine Karten selbst. F\u00fcr jeden Stich deines Teams gibt es eine Nuss.</p></div></div>
    <div class="pgrid games">${ex.filter(([e]) => e.game).map(([e, i]) => ptile(e, i)).join('')}</div>
  </div></section>
  <section class="ex"><div class="wrap">
    <div class="head"><div><h2>Trainieren</h2><p>Kurze \u00dcbungen zu allem, was im Kurs vorkommt. Such dir aus, was du \u00fcben willst.</p></div></div>
    ${STAGES.map((s, si) => { const t = ex.filter(([e]) => !e.game && LESSONS[e.from - 1].stage === si + 1); return t.length ? `<div class="stage" style="--sc:${STCOL[si]}"><h3><span>Stufe ${si + 1}</span>${s}</h3><div class="pgrid">${t.map(([e, i]) => ptile(e, i)).join('')}</div></div>` : '' }).join('')}
  </div></section>`;
  scrollTo(0, 0); reveal();
}
function practicePage(i) {
  L = PRACTICE; cur = i;
  $('#app').innerHTML = `<section class="ex solo"><div class="wrap"><a class="again" href="#ueben">\u2190 Zur\u00fcck zum Spielplatz</a><div id="tabs" hidden></div><div id="stage"></div></div></section>`;
  go(); scrollTo(0, 0);
}

function startPage() {
  L = null;
  const nextL = LESSONS.find(l => !lessonDone(l)) || LESSONS[0], doneN = LESSONS.filter(lessonDone).length;
  $('#app').innerHTML = `
  <div class="hero">${floaters}<div class="wrap">
    <div class="txt"><span class="tag">Online-Kurs f\u00fcr Kinder ab 7</span><h1>Bridge lernen mit Brunton</h1>
      <p>Vier Freunde, ein Tisch und ${LESSONS.length} kurze Lektionen. Du schaust ein Video, \u00fcbst mit echten Spielkarten und spielst selbst mit. Dabei sammelst du N\u00fcsse.</p>
      <div class="cta"><a class="btn big" href="#lektion-${nextL.n}">\u25b6 ${doneN ? 'Weiter mit Lektion ' + nextL.n : 'Los geht\u2019s mit Lektion 1'}</a><a class="btn ghost" href="#ueben">\u00dcben und spielen</a></div></div>
    <div class="pic"><img src="kids/img/gruppe.webp" alt="Brunton der B\u00e4r, Freddy der Biber, Marie die F\u00fcchsin und Elke das Eichh\u00f6rnchen am Bridgetisch"></div>
  </div></div>
  <section class="how3"><div class="wrap"><div class="h3grid">
    <div class="rv" style="--d:0ms"><span class="ic" style="background:#2f6fe0"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="#fff"/></svg></span><div><b>1. Anschauen</b>Brunton und seine Freunde erkl\u00e4ren dir alles in einem kurzen Video.</div></div>
    <div class="rv" style="--d:90ms"><span class="ic" style="background:#d63346"><svg viewBox="0 0 24 24"><rect x="4" y="5" width="10" height="14" rx="2" fill="#fff" transform="rotate(-10 9 12)"/><rect x="10" y="5" width="10" height="14" rx="2" fill="#ffe9a8" transform="rotate(10 15 12)"/></svg></span><div><b>2. \u00dcben und spielen</b>Du l\u00f6st Aufgaben und spielst echte Stiche. Bei Fehlern hilft dir Brunton.</div></div>
    <div class="rv" style="--d:180ms"><span class="ic" style="background:#ffc83d"><svg viewBox="0 0 32 32"><use href="#nut"/></svg></span><div><b>3. N\u00fcsse sammeln</b>F\u00fcr jede richtige Antwort und jeden gewonnenen Stich gibt es eine Nuss.</div></div>
  </div></div></section>
  <section><div class="wrap">
    <div class="head"><div><h2>Die vier Freunde</h2><p>Sie erkl\u00e4ren dir alles und spielen mit dir. Wer wo sitzt, wird jedes Mal neu gelost.</p></div></div>
    <div class="friends">${KEYS.map((k, i) => `<div class="rv" style="--d:${i * 90}ms"><img src="kids/img/${k}.webp" alt="${P[k].n}"><b>${P[k].n}</b><span>${P[k].t}</span><em>${FRIEND[k]}</em></div>`).join('')}</div>
  </div></section>
  <section class="playnow"><div class="wrap">
    <div class="head"><div><h2>Gleich losspielen</h2><p>Auf dem Spielplatz sitzt du selbst am Tisch. Du kannst so oft spielen und \u00fcben, wie du willst.</p></div><a class="again" href="#ueben">Alle \u00dcbungen ansehen \u2192</a></div>
    <div class="pgrid games">${PRACTICE.ex.map((e, i) => e.game ? ptile(e, i) : '').join('')}</div>
  </div></section>
  <section class="why"><div class="wrap why2">
    <div class="rv">${bridgePic}</div>
    <div class="rv" style="--d:120ms"><h2>Warum hei\u00dft das Spiel Bridge?</h2>
      <p>Bridge ist das englische Wort f\u00fcr Br\u00fccke. Mit einer echten Br\u00fccke hat das Spiel wenig zu tun. Aber Bridge baut Br\u00fccken zwischen Menschen.</p>
      <p>Du spielst immer mit einem Partner, sitzt mit Freunden am Tisch und findest dabei oft neue Freunde.</p></div>
  </div></section>
  <section class="ex"><div class="wrap">
    <div class="head"><div><h2>Dein Weg durch den Kurs</h2><p>Jede Lektion hat ein kurzes Video, einen Merksatz und \u00dcbungen. Du kannst jede Lektion so oft machen, wie du willst.</p></div></div>
    <div class="prog rv"><div class="pbar"><i style="width:${doneN / LESSONS.length * 100}%"></i></div><span><b>${doneN} von ${LESSONS.length}</b> Lektionen geschafft \u00b7 <b>${total()}</b> N\u00fcsse gesammelt</span></div>
    ${STAGES.map((s, i) => `<div class="stage" style="--sc:${STCOL[i]}"><h3><span>Stufe ${i + 1}</span>${s}</h3><div class="lgrid">${LESSONS.filter(l => l.stage === i + 1).map((l, j) => `<a class="lcard rv ${lessonDone(l) ? 'done' : ''} ${l === nextL ? 'next' : ''}" style="--d:${j * 70}ms" href="#lektion-${l.n}">
      <span class="av"><img src="kids/img/${l.focus === 'gruppe' ? 'tok-brunton' : 'tok-' + l.focus}.webp" alt=""><i>${lessonDone(l) ? '\u2713' : l.n}</i></span><span><small>${l === nextL ? (doneN ? 'Hier geht es weiter' : 'Hier geht es los') : 'Lektion ' + l.n}</small><b>${l.title}</b><em>${lessonDone(l) ? 'Geschafft \u00b7 ' : ''}${st.nuts[l.n] || 0} ${(st.nuts[l.n] || 0) === 1 ? 'Nuss' : 'N\u00fcsse'}</em></span></a>`).join('')}</div></div>`).join('')}
  </div></section>`;
  scrollTo(0, 0); reveal();
}

function lessonPage(n) {
  L = LESSONS[n - 1]; cur = 0;
  const prev = LESSONS[n - 2], nx = LESSONS[n];
  const figImg = L.focus === 'gruppe' ? 'gruppe' : L.focus;
  $('#app').innerHTML = `
  <div class="lhero ${L.focus === 'gruppe' ? 'grp' : ''}" style="--sc:${STCOL[L.stage - 1]}">${floaters}<div class="wrap">
    <div class="txt"><a class="back" href="#start">\u2190 Alle Lektionen</a><span class="tag">Stufe ${L.stage}: ${STAGES[L.stage - 1]} \u00b7 Lektion ${L.n} von ${LESSONS.length}</span><h1>${L.title}</h1><p>${L.intro}</p></div>
    <div class="pic"><img src="kids/img/${figImg}.webp" alt=""></div>
  </div></div>
  <div class="steps" style="--sc:${STCOL[L.stage - 1]}"><div class="wrap"><button data-go="video"><b>1</b>Anschauen</button><button data-go="uebungen"><b>2</b>\u00dcben</button><button data-go="zuhause"><b>3</b>Zu Hause</button></div></div>
  <section id="video"><div class="wrap">
    <div class="vid">
      <div><video controls preload="metadata" playsinline poster="${L.poster}"><source src="${L.video}" type="video/mp4"></video>
        <details class="read"><summary>Die Geschichte zum Nachlesen</summary>
        ${L.story.map(([w, t]) => `<div class="line ${w === 'b' ? '' : 'alt'}"><img src="kids/img/tok-${SPK[w]}.webp" alt=""><div><b>${P[SPK[w]].n}</b>${suitsIn(t)}</div></div>`).join('')}</details></div>
      <div class="merk rv"><h3>Bruntons Merksatz</h3><div class="mq">${L.merk}</div><ul>${L.learn.map(x => `<li>${suitsIn(x)}</li>`).join('')}</ul></div>
    </div>
  </div></section>
  <section class="ex" id="uebungen"><div class="wrap">
    <div class="head"><div><h2>Jetzt bist du dran</h2><p>Mach die \u00dcbungen der Reihe nach. Wenn du dich vertust, erkl\u00e4rt Brunton dir, warum.</p></div></div>
    <div class="tabs" role="tablist" id="tabs"></div><div id="stage"></div>
    <p class="more">Du willst noch mehr \u00fcben? Auf dem <a href="#ueben">Spielplatz</a> kannst du jede \u00dcbung so oft machen, wie du willst.</p>
  </div></section>
  <section id="zuhause"><div class="wrap home">
    <div class="card rv"><h3>Aufgabe f\u00fcr zu Hause</h3><p>${suitsIn(L.home)}</p></div>
    <div class="pn">${prev ? `<a class="again" href="#lektion-${prev.n}">\u2190 Lektion ${prev.n}: ${prev.title}</a>` : ''}${nx ? `<a class="btn" href="#lektion-${nx.n}">Lektion ${nx.n}: ${nx.title} \u2192</a>` : `<a class="btn" href="#start">Zur Kurs\u00fcbersicht</a>`}</div>
  </div></section>`;
  $('#tabs').onclick = e => { const b = e.target.closest('.tab'); if (b) { cur = b.dataset.t === 'end' ? 'end' : +b.dataset.t; go() } };
  $$('.steps button').forEach(b => b.onclick = () => { const y = document.getElementById(b.dataset.go).getBoundingClientRect().top + scrollY - 70; scrollTo({ top: y, behavior: calm() ? 'auto' : 'smooth' }) });
  go(); scrollTo(0, 0); reveal();
}

function route() {
  playId++;                                              // ein laufendes Spiel endet, wenn die Seite wechselt
  const m = location.hash.match(/^#lektion-(\d+)$/), u = location.hash.match(/^#ueben(?:-(\d+))?$/);
  const n = m ? +m[1] : 0;
  $('#navU')?.classList.toggle('on', !!u); $('#navL')?.classList.toggle('on', !u);
  if (u) { const i = u[1] ? +u[1] - 1 : -1; if (PRACTICE.ex[i]) practicePage(i); else practiceMenu() }
  else if (n >= 1 && n <= LESSONS.length) lessonPage(n); else startPage();
}
addEventListener('hashchange', route);
$('#snd').onclick = () => { st.mute = !st.mute; save(); showSound(); if (!st.mute) snd('ok') };
showNuts(); showSound(); route();
}

};
