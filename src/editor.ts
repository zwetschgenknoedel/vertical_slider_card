import { LitElement, html, css, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { HomeAssistant, fireEvent, LovelaceCardEditor } from 'custom-card-helpers';
import { VerticalSliderCardConfig, FeatureConfig } from './types';
import { DEFAULT_FEATURES, EDITOR_TAG } from './const';

const FEATURE_TYPES = [
  'cover-open-close',
  'cover-position',
] as const;

@customElement(EDITOR_TAG)
export class VerticalSliderCardEditor
  extends LitElement
  implements LovelaceCardEditor
{
  @property({ attribute: false }) public hass!: HomeAssistant;
  @state() private _config!: VerticalSliderCardConfig;

  static styles = css`
    .editor-section {
      margin-bottom: 16px;
    }

    .editor-section-title {
      font-weight: 500;
      font-size: 14px;
      color: var(--primary-text-color);
      margin-bottom: 8px;
      padding: 8px 0 4px;
      border-bottom: 1px solid var(--divider-color);
    }

    .editor-row {
      display: flex;
      flex-direction: column;
      margin-bottom: 8px;
    }

    .feature-toggles {
      display: flex;
      flex-direction: column;
      gap: 16px;
      padding: 4px 0;
    }

    .feature-toggle {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .feature-toggle label {
      font-size: 14px;
      color: var(--primary-text-color);
      cursor: pointer;
    }

    ha-selector,
    ha-icon-picker {
      width: 100%;
    }
  `;

  public setConfig(config: VerticalSliderCardConfig): void {
    this._config = config;
  }

  private _isLastChangedHidden(): boolean {
    return this._config.hide_last_changed ?? this._config.hide_state ?? false;
  }

  protected render() {
    if (!this.hass || !this._config) return nothing;
    const german = this.hass.language.startsWith('de');
    const entityName = this.hass.states[this._config.entity]?.attributes.friendly_name;

    return html`
      <!-- Entity -->
      <div class="editor-section">
        <div class="editor-section-title">
          ${this.hass.localize?.('ui.panel.lovelace.editor.card.generic.entity') || 'Entity'}
        </div>
        <div class="editor-row">
          <ha-selector
            .hass="${this.hass}"
            .selector="${{ entity: { domain: 'cover' } }}"
            .value="${this._config.entity || ''}"
            .required="${true}"
            @value-changed="${this._entityChanged}"
          ></ha-selector>
        </div>
      </div>

      <!-- Content -->
      <div class="editor-section">
        <div class="editor-section-title">
          ${this.hass.localize?.('ui.panel.lovelace.editor.card.generic.appearance') || this.hass.localize?.('ui.panel.lovelace.editor.card.tile.appearance') || (german ? 'Darstellung' : 'Appearance')}
        </div>

        <div class="editor-row">
          <ha-selector
            .hass="${this.hass}"
            .label="${german ? 'Kartenname' : 'Card name'}"
            .selector="${{ text: { placeholder: entityName } }}"
            .value="${this._config.name || ''}"
            @value-changed="${this._nameChanged}"
          ></ha-selector>
        </div>

        <div class="editor-row">
          <ha-icon-picker
            .hass="${this.hass}"
            .label="${this.hass.localize?.('ui.panel.lovelace.editor.card.generic.icon') || 'Icon'}"
            .value="${this._config.icon || ''}"
            @value-changed="${this._iconChanged}"
          ></ha-icon-picker>
        </div>

        <div class="editor-row">
          <ha-selector
            .hass="${this.hass}"
            .label="${german ? 'Balkenfarbe' : 'Slider color'}"
            .selector="${{ ui_color: { include_state: true, default_color: 'state' } }}"
            .value="${this._config.color || 'state'}"
            @value-changed="${this._colorChanged}"
          ></ha-selector>
        </div>

        <div class="editor-row">
          <ha-switch
            name="fill_from_bottom"
            .checked="${this._config.fill_from_bottom === true}"
            @change="${this._fillDirectionChanged}"
          >
            ${german ? 'Von unten füllen (Dachfenster)' : 'Fill from bottom (roof window)'}
          </ha-switch>
        </div>

        <div class="editor-row">
          <ha-switch
            .checked="${this._config.hide_icon !== true}"
            @change="${this._showIconChanged}"
          >
            ${this.hass.localize?.('ui.panel.lovelace.editor.card.generic.show_icon') ||
              (german ? 'Symbol anzeigen' : 'Show icon')}
          </ha-switch>
        </div>

        <div class="editor-row">
          <ha-switch
            .checked="${this._config.hide_state !== true}"
            @change="${this._showStateChanged}"
          >
            ${german ? 'Zustand anzeigen' : 'Show state'}
          </ha-switch>
        </div>

        <div class="editor-row">
          <ha-switch
            name="show_last_changed"
            .checked="${!this._isLastChangedHidden()}"
            @change="${this._showTimestampChanged}"
          >
            ${german ? 'Letzte Änderung anzeigen' : 'Show last changed'}
          </ha-switch>
        </div>
      </div>

      <!-- Features -->
      <div class="editor-section">
        <div class="editor-section-title">
          ${german ? 'Welche Bedienelemente sollen angezeigt werden?' : 'Which Controls should be displayed?'}
        </div>

        <div class="feature-toggles">
          ${FEATURE_TYPES.map(
            (type) => html`
              <div class="feature-toggle">
                <label>${this._featureLabel(type)}</label>
                <ha-switch
                  .checked="${this._hasFeature(type)}"
                  @change="${(e: Event) => this._featureToggled(e, type)}"
                ></ha-switch>
              </div>
            `,
          )}
        </div>
      </div>
    `;
  }

  private _hasFeature(type: FeatureConfig['type']): boolean {
    return (this._config.features ?? DEFAULT_FEATURES).some((f) => f.type === type);
  }

  private _featureLabel(type: string): string {
    switch (type) {
      case 'cover-open-close':
        return this.hass.localize?.('ui.panel.lovelace.editor.features.types.cover-open-close.label') || 'Open/Close';
      case 'cover-position':
        return this.hass.localize?.('ui.panel.lovelace.editor.features.types.cover-position.label') || 'Position';
      case 'cover-tilt':
        return this.hass.localize?.('ui.panel.lovelace.editor.features.types.cover-tilt.label') || 'Tilt';
      case 'cover-tilt-position':
        return this.hass.localize?.('ui.panel.lovelace.editor.features.types.cover-tilt-position.label') || 'Tilt position';
      default:
        return type;
    }
  }

  private _entityChanged(ev: CustomEvent): void {
    const value = ev.detail.value;
    if (!value) return;
    this._updateConfig({ entity: value });
  }

  private _nameChanged(ev: CustomEvent<{ value?: string }>): void {
    this._updateConfig({ name: ev.detail.value || undefined });
  }

  private _iconChanged(ev: CustomEvent): void {
    this._updateConfig({ icon: ev.detail.value || undefined });
  }

  private _colorChanged(ev: CustomEvent): void {
    const color = ev.detail.value;
    this._updateConfig({ color: color && color !== 'state' ? color : undefined });
  }

  private _fillDirectionChanged(ev: Event): void {
    this._updateConfig({ fill_from_bottom: (ev.target as HTMLInputElement).checked || undefined });
  }

  private _showIconChanged(ev: Event): void {
    const target = ev.target as HTMLInputElement;
    this._updateConfig({ hide_icon: !target.checked || undefined });
  }

  private _showStateChanged(ev: Event): void {
    const target = ev.target as HTMLInputElement;
    this._updateConfig({
      hide_state: !target.checked || undefined,
      hide_last_changed: this._isLastChangedHidden(),
    });
  }

  private _showTimestampChanged(ev: Event): void {
    this._updateConfig({ hide_last_changed: !(ev.target as HTMLInputElement).checked });
  }

  private _featureToggled(ev: Event, type: FeatureConfig['type']): void {
    const checked = (ev.target as HTMLInputElement).checked;
    const features = (this._config.features ?? DEFAULT_FEATURES).filter((f) => f.type !== type);
    if (checked) features.push({ type });
    this._updateConfig({ features });
  }

  private _updateConfig(changes: Partial<VerticalSliderCardConfig>): void {
    this._config = { ...this._config, ...changes };
    fireEvent(this, 'config-changed', { config: this._config });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [EDITOR_TAG]: VerticalSliderCardEditor;
  }
}
