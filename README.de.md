# Audio Switcher für Modue

[English](README.md) · **Deutsch**

Wechsle mit einem Tastendruck am Modue Click zwischen Kopfhörern, Lautsprechern und weiteren Audioausgängen. Beide LEDs zeigen in derselben Farbe an, welcher Ausgang aktiv ist.

**[Version 2.7.7 herunterladen (.tgz)](https://github.com/DJaldi/modue-audio-switcher/releases/download/v2.7.7/audio-switcher-2.7.7.tgz)** · [Alle Versionen](https://github.com/DJaldi/modue-audio-switcher/releases)

## Installation und Updates

**Update von Audio-Wechsel** — Ab Version 2.7.7 heißt das Plugin **Audio Switcher**. Die interne ID `audio-wechsel` bleibt gleich. Importiere die neue Datei als Update, ohne das bisherige Plugin vorher zu löschen.

1. Lade die TGZ-Datei über den Link oben herunter und lass sie gepackt.
2. Öffne in Modue **Einstellungen → Plugins** und importiere die Datei als privates Plugin.
3. Wenn du Audio Switcher aktualisierst, bestätige **Ersetzen**, sobald Modue danach fragt.

Falls nach dem Update noch „Audio-Wechsel“ oder `switchHint` erscheint, beende Modue vollständig über das Symbol im Infobereich und starte die App neu.

## Click-Taste einrichten

Version 2.7.7 übernimmt die Sprache der Modue-App (Deutsch, Englisch, Französisch, Polnisch oder Japanisch). Bei anderen Sprachen wird Englisch verwendet. Die Gerätenamen kommen vom Betriebssystem.

1. Wähle eine Taste am Click-Modul und weise ihr das Bedien-Set **Audio Switcher mit beiden LEDs** zu.
2. Öffne **Drücken → Audioausgänge bearbeiten**. Wähle unter **Ausgang 1** und **Ausgang 2** deine ersten beiden Wiedergabegeräte aus.
3. Wähle in der nächsten freien Zeile **＋ Gerät auswählen**, um weitere Geräte hinzuzufügen. Du kannst bis zu 16 Ausgänge einrichten. Mit **❌ Entfernen** löschst du einen zusätzlichen Eintrag.
4. Öffne **LEDs → Ausgabe • links** oder **Ausgabe • rechts**. Wähle für jede Ausgangsnummer eine Farbe. Änderst du die Farbe auf einer Seite, übernehmen beide LEDs die neue Farbe.

Als Beispiel kannst du für Ausgang 1 deine Lautsprecher mit Türkis und für Ausgang 2 deine Kopfhörer mit Orange belegen. Sind die Lautsprecher aktiv, wechselt der erste Tastendruck zu den Kopfhörern. Beide LEDs leuchten orange. Beim nächsten Tastendruck hörst du wieder über die Lautsprecher und beide LEDs leuchten türkis.

## Reihenfolge und Farben

Die Taste schaltet in der eingestellten Reihenfolge durch die verfügbaren Geräte. Leere Plätze und doppelte Geräte werden übersprungen. Ist der aktuelle Systemausgang nicht in deiner Liste, wählt der nächste Tastendruck das erste verfügbare Gerät der Liste.

Für Ausgang 1 ist Blau voreingestellt, für Ausgang 2 Grün. Bei weiteren Ausgängen bleiben die LEDs zunächst aus. Mit **❌** in der Farbpalette schaltest du die LEDs für diesen Ausgang aus. Das Gerät bleibt in der Liste.

## Kompatibilität und Berechtigungen

| Plattform | Testergebnis für 2.7.7 |
| --- | --- |
| Windows | Positive Rückmeldung zu 2.7.7. Wechsel in beide Richtungen und beide LEDs mit 2.7.4 geprüft. |
| Ubuntu | Umschalten und beide LEDs in VirtualBox mit USB-Durchreichung erfolgreich getestet |
| macOS | Ungetestet. Diese Version enthält keine eigene macOS-Anbindung. |

Beim Update von 2.7.4 auf 2.7.7 unter Ubuntu blieben die Belegung von Taste 5 und beide Geräte nach dem Neustart erhalten. Ein Tastendruck wechselte zum Astro A50 (beide LEDs grün), ein weiterer zurück zum internen Audioausgang (beide LEDs blau).

Deutsch und Englisch wurden direkt in Modue geprüft. Automatisierte Tests deckten alle fünf Sprachen und den Rückfall auf Englisch ab.

Audio Switcher benötigt die Systemsteuerung, um das Standard-Wiedergabegerät zu ändern. Erlaube Modue unter Linux außerdem **Andere Programme starten**. Das Plugin liest die PipeWire-Geräte mit `/usr/bin/pw-dump` aus und wechselt den Ausgang mit `/usr/bin/wpctl`.

## Häufige Fragen

- **Die Taste wechselt das Gerät nicht?** Prüfe, ob zwei unterschiedliche Geräte angeschlossen und in Modue ausgewählt sind.
- **Beide LEDs bleiben aus?** Prüfe, ob der aktive Systemausgang in deiner Liste steht und eine Farbe zugewiesen ist.
- **Modue meldet beim Import einen doppelten Namen?** Eine ältere manuelle Installation kann außerhalb des Ordners für private Plugins registriert sein. Sichere vor der Umstellung deine Einstellungen. Der Dateiname der TGZ hat keinen Einfluss auf die Plugin-ID.
