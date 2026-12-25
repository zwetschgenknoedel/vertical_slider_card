# Vertical Slider Card

A custom Home Assistant Lovelace card that provides a vertical slider for cover entities (blinds, awnings, shutters) — replicating the native HA cover popup slider as a standalone dashboard card.

## Examples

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

The slider and optional buttons adapt to the available width, including
4, 5 and 6 columns in a Sections dashboard. The card keeps 12 px of side
padding and 8 px between the controls and the header or footer.

## Features

- Vertical slider matching the native HA cover popup behavior
- Drag to set target position, tracks real entity state after release
- Full HA theme support — all colors derived from the active dashboard theme
- Open / Close / Stop buttons beside the slider
- Toggle slider and buttons independently via features
- Show the closed state or the percentage open when the position is known
- Hide the icon, state and last-changed time independently
- Responsive tooltip (centered on the slider if neither side has room)
- Visual card editor
- Localization follows HA language setting
- HACS compatible

## Installation

### HACS (recommended)

1. Open HACS in your Home Assistant instance
2. Go to **Frontend** > **Custom repositories**
3. Add `https://github.com/L3t4l3s/vertical_slider_card` as a **Dashboard** repository
4. Install **Vertical Slider Card**
5. Restart Home Assistant

### Manual

1. Download `vertical-slider-card.js` from the [latest release](https://github.com/L3t4l3s/vertical_slider_card/releases/latest)
2. Copy it to your `config/www/` folder
3. Add the resource in **Settings > Dashboards > Resources**:
   - URL: `/local/vertical-slider-card.js`
   - Type: JavaScript Module

## Configuration

### Options

| Option | Type | Default | Description |
|---|---|---|---|
| `entity` | string | **required** | Cover entity ID |
| `name` | string | Entity name | Override display name |
| `icon` | string | Entity icon | Override icon |
| `color` | string | Theme color | Fill color from the visual editor or a Home Assistant color token (e.g. `purple`, `blue`) |
| `fill_from_bottom` | boolean | `false` | Fill upward as the cover opens instead of downward as it closes |
| `hide_icon` | boolean | `false` | Hide the icon in the header |
| `hide_state` | boolean | `false` | Hide the state text |
| `hide_last_changed` | boolean | Same as `hide_state` | Hide the timestamp. Set to `false` to show it even when the state is hidden. |
| `tap_action` | action | `more-info` | Tap action on card body |
| `hold_action` | action | `none` | Hold action |
| `double_tap_action` | action | `none` | Double tap action |
| `features` | list | `[]` | Feature controls (see below) |

### Features

| Type | Description |
|---|---|
| `cover-position` | Show the vertical position slider |
| `cover-open-close` | Open / Stop / Close buttons beside the slider |

With no features or an empty list, the slider is shown by default. Use `cover-open-close` alone for buttons only, or combine it with `cover-position` for both.

## Development

```bash
npm install
npm run build        # Production build
npm run watch        # Development with file watching
npm start            # Dev server on port 5000
```

After building, open `tests/card.html` in a browser. It checks the built card
against simulated Home Assistant data and displays `PASS` or a list of failures.

## License

MIT
