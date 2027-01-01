# Audio-Wechsel for Modue

Switch your default audio output with one press of a Modue Click button. Both LEDs show the same color so you can see which output is active. The plugin interface is in German.

## Install or update

[Download Audio-Wechsel 2.7.4](releases/audio-wechsel-2.7.4.tgz?raw=true) and keep the file compressed. In Modue, open Settings → Plugins and import the TGZ as a private plugin. For updates, confirm replacement when prompted.

## Configure your button

1. Assign **Audio-Wechsel mit beiden LEDs** to a Click button.
2. Open **Drücken** and select your playback devices in the order you want to cycle through them.
3. Under **LEDs**, choose a color for each output. Press the button to switch and check the colors.

## Compatibility

| System | Test status |
| --- | --- |
| Windows | Switching and both LEDs tested on a physical Click module |
| Ubuntu | Switching and both LEDs tested in VirtualBox with USB passthrough |
| macOS | Untested |

The plugin requests system control to switch audio devices. On Linux it also uses permission to start external programs. It reads PipeWire devices with /usr/bin/pw-dump and sets the default output with /usr/bin/wpctl. Both tools must be available.

## Package contents

The plugin runs directly from dist/index.js. The manifest is package.json. The TGZ contains these two files under package/. No separate configuration editor is required.

SHA-256 for version 2.7.4

    51414d07a55277ffaa0a6042d1e539f752ff1e13354f33fa2b5fbe345318f621
