// SPDX-License-Identifier: GPL-3.0-or-later
// ---------------------------------------------------------
// GNOME Shell Extension: Google Search Indicator (GNOME 45+)
// ---------------------------------------------------------

// GNOME libraries
import GObject from 'gi://GObject';
import St from 'gi://St';
import Clutter from 'gi://Clutter';
import Gio from 'gi://Gio';
import GLib from 'gi://GLib';

// GNOME Shell UI modules
import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import * as PanelMenu from 'resource:///org/gnome/shell/ui/panelMenu.js';
import * as PopupMenu from 'resource:///org/gnome/shell/ui/popupMenu.js';
import { Extension } from 'resource:///org/gnome/shell/extensions/extension.js';

// ---------------------------------------------------------
// Helper: resolve a file path inside the extension directory
// ---------------------------------------------------------
// Use the new Extension API to get the extension object via this module URL.
function getExtensionFilePath(relativePath) {
  const self = Extension.lookupByURL(import.meta.url);
  return `${self.dir.get_path()}/${relativePath}`;
}

// ---------------------------------------------------------
// Main Indicator Class
// ---------------------------------------------------------
const GoogleSearchIndicator = GObject.registerClass(
  class GoogleSearchIndicator extends PanelMenu.Button {
    constructor() {
      // alignment=0.0 (left), accessible name
      super(0.0, 'Google Search');

      // Icon from extension directory
      const iconPath = getExtensionFilePath('icon.svg');
      const icon = new St.Icon({
        gicon: Gio.icon_new_for_string(iconPath),
        style_class: 'system-status-icon',
      });
      this.add_child(icon);

      // Build the dropdown menu
      this._createMenu();
    }

    _createMenu() {
      // Base container for the entry
      const menuItem = new PopupMenu.PopupBaseMenuItem({
        reactive: false,
        can_focus: false,
      });

      // Text entry for queries
      this._searchEntry = new St.Entry({
        name: 'searchEntry',
        hint_text: 'Enter search query...',
        track_hover: true,
        can_focus: true,
        style_class: 'search-entry',
        style: 'min-width: 250px; padding: 8px;',
      });

      // Handle Enter key press inside the entry
      this._searchEntry.clutter_text.connect('key-press-event', (_actor, event) => {
        const keyval = event.get_key_symbol();
        if (keyval === Clutter.KEY_Return || keyval === Clutter.KEY_KP_Enter) {
          this._performSearch();
          return Clutter.EVENT_STOP;
        }
        return Clutter.EVENT_PROPAGATE;
      });

      menuItem.add_child(this._searchEntry);
      this.menu.addMenuItem(menuItem);

      //Clickable button below the entry
      const searchButton = new PopupMenu.PopupMenuItem('Search Google');
      searchButton.connect('activate', () => this._performSearch());
      this.menu.addMenuItem(searchButton);
    }

    _performSearch() {
      const searchText = this._searchEntry.get_text().trim();
      if (searchText.length === 0)
        return;

      const encodedQuery = encodeURIComponent(searchText);
      const searchUrl = `https://www.google.com/search?q=${encodedQuery}`;

      this._openUrl(searchUrl);

      this._searchEntry.set_text('');
      this.menu.close();
    }

    _openUrl(url) {
      // Try GLib.spawn_async first
      try {
        GLib.spawn_async(
          null,
          ['/usr/bin/xdg-open', url],
          null,
          GLib.SpawnFlags.SEARCH_PATH,
          null
        );
        return;
      } catch (_error) {
        // Fallback: Gio.Subprocess
        try {
          const proc = new Gio.Subprocess({
            argv: ['xdg-open', url],
            flags: Gio.SubprocessFlags.NONE,
          });
          proc.init(null);
          return;
        } catch (fallbackError) {
          // Final fallback: show GNOME notification
          Main.notify('Error', `Could not open browser: ${fallbackError.message}`);
        }
      }
    }

    vfunc_event(event) {
      // Show/hide menu when panel icon is clicked
      if (event.type() === Clutter.EventType.BUTTON_PRESS) {
        this.menu.toggle();
        // Focus entry when menu is open
        if (this.menu.isOpen && this._searchEntry)
          global.stage.set_key_focus(this._searchEntry);
        return Clutter.EVENT_STOP;
      }
      return super.vfunc_event(event);
    }
  }
);

// ---------------------------------------------------------
// Extension Entry Point (GNOME 45+)
// ---------------------------------------------------------
export default class GoogleSearchExtension extends Extension {
  constructor(metadata) {
    super(metadata);
    this._indicator = null;
  }

  enable() {
    this._indicator = new GoogleSearchIndicator();
    // Add indicator to top panel (right side, priority 1)
    Main.panel.addToStatusArea(this.metadata.uuid, this._indicator, 1, 'right');
  }

  disable() {
    if (this._indicator) {
      this._indicator.destroy();
      this._indicator = null;
    }
  }
}
