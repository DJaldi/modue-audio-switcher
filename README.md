# Audio Switcher for Modue

**English** · [Deutsch](README.de.md)

Switch between headphones, speakers and other audio outputs with one press of a Modue Click button. Both LEDs show the color of the active output.

**[Download version 2.7.7 (.tgz)](https://github.com/DJaldi/modue-audio-switcher/releases/download/v2.7.7/audio-switcher-2.7.7.tgz)** · [All releases](https://github.com/DJaldi/modue-audio-switcher/releases)

## Install or update

**Upgrading from Audio-Wechsel** — Starting with version 2.7.7, the plugin is called **Audio Switcher**. The plugin ID remains `audio-wechsel`. Import the new file as an update and keep the existing plugin installed.

1. Download the TGZ file linked above and leave it compressed.
2. In Modue, open **Settings → Plugins** and import the file as a private plugin.
3. If you’re updating Audio Switcher, confirm **Replace** when prompted.

If you still see “Audio-Wechsel” or `switchHint` after updating, quit Modue from the system tray and reopen it.

## Set up your Click button

Version 2.7.7 follows the Modue app language (English, German, French, Polish or Japanese). Other languages default to English. Device names come from your operating system.

1. Select a Click button and assign **Audio Switcher with both LEDs**.
2. Open **Press → Edit audio outputs**. Select your first two playback devices under **Output 1** and **Output 2**.
3. To add more devices, choose **＋ Select device** in the next free row. You can configure up to 16 outputs. Use **❌ Remove** to remove an additional device.
4. Open **LEDs → Output • left** or **Output • right**. Choose a color for each numbered output. Changing the color on either side updates both LEDs.

For example, set output 1 to speakers in turquoise and output 2 to headphones in orange. With the speakers active, press once to switch to headphones. Both LEDs turn orange. Press again to return to the speakers and turquoise LEDs.

## How switching works

The button cycles through the available devices in the order you chose, skipping empty slots and duplicates. If the current system output is outside your list, the next press selects the first available device in it.

The default colors are blue for output 1 and green for output 2. Additional outputs start with the LEDs off. Select **❌** in the color palette to turn off the LEDs for that output without removing the device.

## Compatibility and permissions

| Platform | Test results for 2.7.7 |
| --- | --- |
| Windows | User reported success with 2.7.7. Switching in both directions and both LEDs verified with 2.7.4. |
| Ubuntu | Switching and both LEDs verified in VirtualBox with USB passthrough |
| macOS | Untested. This version has no dedicated macOS implementation. |

On Ubuntu, the upgrade from 2.7.4 to 2.7.7 preserved the button 5 assignment and both devices across a restart. One press switched to the Astro A50 (both LEDs green). The next switched back to internal audio (both LEDs blue).

German and English were checked in Modue. Automated tests covered all five languages and the fallback to English.

The plugin uses system control to change the default playback device. On Linux, allow Modue to start external programs so the plugin can read PipeWire devices with `/usr/bin/pw-dump` and switch outputs with `/usr/bin/wpctl`.

## Troubleshooting

- **Nothing changes when you press the button?** Check that two different devices are connected and selected in Modue.
- **Both LEDs are off?** Check that the active system output is in your list and has a color assigned.
- **The import reports a duplicate name?** An older manual installation may be registered outside Modue’s private plugin folder. Back up your settings before migrating it. Renaming the TGZ file won’t change the plugin ID.
