# Google Search GNOME Extension

[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](https://www.gnu.org/licenses/gpl-3.0)
[![GNOME Shell](https://img.shields.io/badge/GNOME%20Shell-42%E2%80%9346-blue)](https://www.gnome.org/)

> Quick Google search directly from your GNOME Shell top panel

A lightweight GNOME Shell extension that provides instant access to Google search without opening your browser first. Simply click the panel icon, type your query, and search!


[![Watch the demo](screenshots/demo.png)](https://youtu.be/DEPToYiBEMc)

## Features

- 🔍 **Quick Access**: Search Google directly from the top panel
- ⌨️ **Keyboard Friendly**: Press Enter to search instantly  
- 🎨 **Native Integration**: Matches your GNOME theme
- 🚀 **Lightweight**: Minimal resource usage
- 🔧 **Simple Setup**: No configuration required

## Requirements

- **GNOME Shell**: 42, 43, 44, 45, 46
- **Compatible with**: Wayland and X11
- **Dependencies**: None (uses system libraries)

## Installation

### Method 1: GNOME Extensions Website (Recommended)

[![Get it on GNOME Extensions](https://raw.githubusercontent.com/andyholmes/gnome-shell-extensions-badge/master/get-it-on-ego.svg?sanitize=true)](https://extensions.gnome.org/extension/YOUR-EXTENSION-ID/)

1. Visit the extension page
2. Click the toggle switch to install
3. The extension will be automatically enabled

### Method 2: Manual Installation

```bash
# Clone the repository
git clone https://github.com/chrysophilist/google-search-gnome-extension.git

# Copy to extensions directory
mkdir -p ~/.local/share/gnome-shell/extensions/
cp -r google-search-gnome-extension ~/.local/share/gnome-shell/extensions/google-search@chrysophilist.github.io/

# Restart GNOME Shell
# On X11: Alt+F2, type 'r', press Enter
# On Wayland: Log out and log back in

# Enable the extension
gnome-extensions enable google-search@chrysophilist.github.io
```

### Method 3: From Release Archive

1. Download the latest `.zip` from [Releases](https://github.com/chrysophilist/google-search-gnome-extension/releases)
2. Extract to `~/.local/share/gnome-shell/extensions/`
3. Restart GNOME Shell and enable

## Usage

1. **Open**: Click the search icon in the top panel
2. **Search**: Type your query in the input field
3. **Execute**: Press Enter or click "Search Google"
4. **Result**: Your default browser opens with Google results

### Keyboard Shortcuts

- `Enter` or `Return`: Execute search
- `Escape`: Close menu without searching

## Screenshots

![Light](screenshots/screenshot.png)

## Troubleshooting

### Extension Not Showing

- Verify folder name matches: `google-search@chrysophilist.github.io`
- Restart GNOME Shell properly
- Check if extension is enabled: `gnome-extensions list`

### Browser Not Opening

- Ensure `xdg-open` is available: `which xdg-open`
- Check default browser settings
- Review logs: `journalctl -f -o cat /usr/bin/gnome-shell`

### Common Issues

- **Wayland users**: Log out/in instead of Alt+F2 → r
- **Permission errors**: Check file permissions in extensions directory
- **Icon missing**: Ensure `icon.svg` exists in extension folder

## Development

### Building from Source

```bash
git clone https://github.com/chrysophilist/google-search-gnome-extension.git
cd google-search-gnome-extension

# Install to local extensions directory
make install

# Or create a package
make package
```

### File Structure

```bash
google-search@chrysophilist.github.io/
├── extension.js       # Main extension code
├── metadata.json      # Extension metadata
├── stylesheet.css     # Custom styling
├── icon.svg          # Panel icon
└── LICENSE           # GPL-3.0 license
```

## License

This project is licensed under the GNU General Public License v3.0 - see the [LICENSE](LICENSE) file for details.

## Support

- 🐛 **Bug Reports**: [GitHub Issues](https://github.com/chrysophilist/google-search-gnome-extension/issues)
- 💡 **Feature Requests**: [GitHub Discussions](https://github.com/chrysophilist/google-search-gnome-extension/discussions)


---

**Made with ❤️ for the GNOME community**