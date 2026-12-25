# Vertical Slider Card

A vertical slider for Home Assistant dashboards. This fork of [L3t4l3s/vertical_slider_card](https://github.com/L3t4l3s/vertical_slider_card) adds a roof window mode and improves the layout on narrow cards.

## What's different in this fork?

- **Roof windows:** Set `fill_from_bottom: true` for an empty bar when closed and a full bar when open. The original shutter behavior remains the default.
- **Tile-style header:** The state (e.g. “Closed” or “35 % open”) and last-changed time now appear directly below the title. Hide the timestamp independently with `hide_last_changed: true`.
- **Narrow cards:** The slider and buttons resize to keep side padding, and the tooltip moves to the center when space is tight. Use Home Assistant’s precision mode for 4 or 5 columns.
- **Visual editor:** Set a card name without renaming the entity, pick the fill color and adjust the fill direction. Turn on the switches to show the icon, state or timestamp.
- **Header only:** Turn off both controls or set `features: []` to display just the header.
- **Keyboard controls:** Arrow Up and Page Up now open the cover further, matching the direction of a drag.

[Roof window example](#roof-window) · [Header-only example](#header-only) · [Installation](#installation) · [Visual editor](#visual-editor) · [YAML options](#options)

## Examples

The screenshots below show the original layout. In this fork, the state and last-changed time appear **below the title, above the controls**.

<table>
  <tr>
    <td align="center"><b>Minimal</b><br>Slider only</td>
    <td align="center"><b>Buttons only</b><br>No slider</td>
    <td align="center"><b>Full</b><br>Slider + Buttons + Status</td>
  </tr>
  <tr>
    <td><img src="images/minimal.png" width="140"></td>
    <td><img src="images/buttons.png" width="140"></td>
    <td><img src="images/full.png" width="200"></td>
  </tr>
  <tr>
    <td>

```yaml
type: custom:vertical-slider-card
entity: cover.living_room
name: Living
hide_icon: true
hide_state: true
features:
  - type: cover-position
```

</td>
    <td>

```yaml
type: custom:vertical-slider-card
entity: cover.kitchen
features:
  - type: cover-open-close
```

</td>
    <td>

```yaml
type: custom:vertical-slider-card
entity: cover.bedroom
features:
  - type: cover-position
  - type: cover-open-close
```

</td>
  </tr>
</table>

### Roof window

```yaml
type: custom:vertical-slider-card
entity: cover.roof_window
name: Skylight
color: blue
fill_from_bottom: true
hide_last_changed: true
features:
  - type: cover-position
grid_options:
  columns: 4
  rows: 5
```

With `fill_from_bottom`, a closed window has an empty bar and the handle at
the bottom. Drag up to open it. At 100% the bar is full. The direction of
the fill never changes the position sent to Home Assistant.

### Header only

Show the name and state without a slider, buttons or timestamp:

```yaml
type: custom:vertical-slider-card
entity: cover.roof_window
name: Skylight
hide_last_changed: true
features: []
```

The card recommends automatic height in this mode. If you previously set a fixed height, enable **Fit to content** in the Layout tab to remove unused space.

## Installation

If you are switching from the original card, replace its dashboard resource instead of loading both versions. They register the same `custom:vertical-slider-card` element, so existing dashboards can keep their card type.

### HACS (recommended)

1. Open HACS in your Home Assistant instance
2. Go to **Frontend** > **Custom repositories**
3. Add `https://github.com/zwetschgenknoedel/vertical_slider_card` as a **Dashboard** repository
4. Install **Vertical Slider Card**
5. Restart Home Assistant

### Manual

1. Download [vertical-slider-card.js](https://raw.githubusercontent.com/zwetschgenknoedel/vertical_slider_card/main/dist/vertical-slider-card.js) from this fork's `main` branch.
2. Copy it to your `config/www/` folder
3. Add the resource in **Settings > Dashboards > Resources**:
   - URL: `/local/vertical-slider-card.js`
   - Type: JavaScript Module

## Configuration

### Visual editor

1. Add **Vertical Slider Card** to your dashboard and select a `cover` entity.
2. Under **Appearance**, enter a **Card name** or leave it blank to follow the entity name. Choose a slider color or keep the theme default.
3. Enable **Fill from bottom (roof window)** for a bar that fills as the window opens. Leave it off for a shutter that fills as it closes.
4. Set **Show icon**, **Show state** and **Show last changed** independently. An enabled switch means the item is visible.
5. Under **Which Controls should be displayed?**, choose the position slider, the open/stop/close buttons, both or neither. Only buttons supported by the entity appear.

The editor uses **Welche Bedienelemente sollen angezeigt werden?** on German dashboards and the English heading otherwise.

### Choosing 4 or 5 columns

In a Sections dashboard, open the card's **Layout** tab. Turn off **Use recommended size**, then click the four-square grid icon at the upper left of the size picker. **Precision mode** lets you adjust the width one column at a time instead of three. You can also set `grid_options.columns` in YAML, as in the [roof window example](#roof-window).

### Slider controls

Drag up to open and down to close. While dragging, the tooltip shows the target position. After release, the slider follows the position reported by Home Assistant.

With the slider focused, use **↑ / ↓** for 1 percentage point, **Page Up / Page Down** for 10, **Home** to close and **End** to open fully.

### Options

The visual editor uses **Show** switches, while YAML keeps the original `hide_*` options. For example, turning **Show state** off and **Show last changed** on sets `hide_state: true` and `hide_last_changed: false`.

| Option | Type | Default | Description |
|---|---|---|---|
| `entity` | string | **required** | Cover entity ID |
| `name` | string | Entity name | Set a title for this card only. Clear **Card name** in the editor to use the entity name again. |
| `icon` | string | Entity icon | Override icon |
| `color` | string | Theme color | Fill color from the visual editor or a Home Assistant color token (e.g. `purple`, `blue`) |
| `fill_from_bottom` | boolean | `false` | Fill upward as the cover opens instead of downward as it closes |
| `hide_icon` | boolean | `false` | Hide the icon in the header |
| `hide_state` | boolean | `false` | Hide the state text |
| `hide_last_changed` | boolean | Same as `hide_state` | Hide the timestamp. Set to `false` to show it even when the state is hidden. |
| `tap_action` | action | `more-info` | Tap action on card body |
| `hold_action` | action | `none` | Hold action |
| `double_tap_action` | action | `none` | Double tap action |
| `features` | list | Slider only | Set `[]` for the header only (see below) |

### Features

| Type | Description |
|---|---|
| `cover-position` | Show the vertical position slider |
| `cover-open-close` | Open / Stop / Close buttons beside the slider |

Omit `features` to show the slider by default. Use `cover-open-close` alone for buttons only, or combine it with `cover-position` for both.

**Upgrading:** An explicit `features: []` now hides both controls. If you previously used an empty list to show the slider, remove the `features` line or add `cover-position`.

## Development

```bash
npm install
npm run build        # Production build
npm run watch        # Development with file watching
npm start            # Dev server on port 5000
```

The production build writes a single file, `dist/vertical-slider-card.js`, with license notices included. Open `tests/card.html` in a browser after building to check the card and editor against simulated Home Assistant data. The page displays `PASS` or a list of failures.

## License

MIT
