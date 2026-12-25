import { css } from 'lit';

export const cardStyles = css`
  :host {
    display: block;
    height: 100%;
  }

  ha-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 8px 12px;
    box-sizing: border-box;
    height: 100%;
    min-height: 200px;
    overflow: hidden;
    position: relative;
  }

  ha-card[header-only] {
    min-height: 0;
    justify-content: center;
  }

  ha-card[header-only] .header {
    margin-bottom: 0;
  }

  .header {
    display: block;
    container-type: inline-size;
    text-align: center;
    width: 100%;
    flex-shrink: 0;
    margin-bottom: var(--ha-space-2, 8px);
    --ha-tile-info-secondary-font-size: clamp(10px, 16cqi, var(--ha-font-size-s, 12px));
  }

  .primary,
  .secondary {
    display: flex;
    width: 100%;
  }

  .primary {
    align-items: center;
    justify-content: center;
    gap: var(--ha-space-2, 8px);
  }

  .secondary {
    flex-direction: column;
    white-space: normal;
  }

  /* Dashboards without a native tile may not load ha-tile-info. */
  ha-tile-info:not(:defined) .primary {
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
  }

  ha-tile-info:not(:defined) .secondary {
    font-size: var(--ha-tile-info-secondary-font-size);
    line-height: var(--ha-line-height-condensed, 1.2);
  }

  .header ha-icon {
    --mdc-icon-size: 20px;
    flex-shrink: 0;
  }

  .entity-name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .last-changed {
    color: var(--secondary-text-color);
  }

  /* Slider area: slider + side buttons */
  .slider-area {
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: stretch;
    gap: clamp(6px, 7%, 12px);
    width: 100%;
    min-height: 0;
    padding: 0;
  }

  .slider-container {
    display: flex;
    flex: 0 1 var(--slider-width, 78px);
    min-width: 0;
    justify-content: center;
    align-items: stretch;
  }

  vertical-cover-slider {
    width: 100%;
    min-width: 0;
  }

  /* Side buttons: vertical column next to slider, full height */
  .side-buttons {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    flex: 0 1 64px;
    min-width: 0;
  }

  .cover-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 1;
    min-height: 0;
    width: 100%;
    border: none;
    padding: 0;
    margin: 0;
    cursor: pointer;
    color: var(--secondary-text-color);
    background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
    border-radius: 14px;
    outline: none;
    -webkit-tap-highlight-color: transparent;
    transition: background 120ms ease-in-out;
    --mdc-icon-size: 24px;
  }

  .cover-btn + .cover-btn {
    margin-top: 8px;
  }

  .cover-btn:active {
    background: color-mix(in srgb, var(--secondary-text-color) 25%, transparent);
  }

  /* Bottom features */
  .bottom-features {
    display: flex;
    gap: 8px;
    width: 100%;
    justify-content: center;
    flex-shrink: 0;
    margin-top: 4px;
  }

  .bottom-features ha-icon-button {
    --mdc-icon-button-size: 40px;
    --mdc-icon-size: 20px;
    color: var(--secondary-text-color);
  }

  /* Unavailable state */
  :host([unavailable]) ha-card {
    opacity: 0.5;
    pointer-events: none;
  }
`;

export const sliderStyles = css`
  :host {
    display: flex;
    width: var(--slider-width, 78px);
    height: 100%;
    min-height: 0;
    --slider-color: var(--state-cover-color, var(--primary-color));
  }

  .container {
    position: relative;
    width: 100%;
    flex: 1;
    min-height: 0;
  }

  .slider {
    position: absolute;
    inset: 0;
    border-radius: 20px;
    overflow: hidden;
    touch-action: none;
    cursor: pointer;
    outline: none;
  }

  .slider:focus-visible {
    box-shadow: 0 0 0 2px var(--slider-color);
  }

  .slider-track-bg {
    position: absolute;
    inset: 0;
    background: var(--slider-bg, color-mix(in srgb, var(--slider-color) 20%, transparent));
  }

  .slider-track-fill {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    background: var(--slider-color);
    border-radius: 14px 14px 8px 8px;
    transition: height var(--transition-duration, 180ms) ease-in-out;
  }

  .slider-track-fill.from-bottom {
    top: auto;
    bottom: 0;
    border-radius: 8px 8px 14px 14px;
  }

  .from-bottom + .slider-handle {
    box-shadow: 0 0 2px rgba(0, 0, 0, 0.6);
  }

  :host([pressed]) .slider-track-fill {
    transition: none;
  }

  .slider-handle {
    position: absolute;
    left: 22%;
    right: 22%;
    height: 4px;
    background: var(--text-primary-color, #fff);
    border-radius: 2px;
    pointer-events: none;
    transition: top var(--transition-duration, 180ms) ease-in-out;
  }

  :host([pressed]) .slider-handle {
    transition: none;
  }

  .tooltip {
    position: absolute;
    font-size: 13px;
    font-weight: 500;
    color: var(--primary-text-color);
    background: var(--ha-card-background, var(--card-background-color, #1c1c1c));
    padding: 2px 4px;
    border-radius: 6px;
    pointer-events: none;
    opacity: 0;
    transition: opacity 120ms ease-in-out;
    white-space: nowrap;
  }

  .tooltip.left {
    right: 100%;
    text-align: right;
  }

  .tooltip.right {
    left: 100%;
    text-align: left;
  }

  .tooltip.center {
    left: 50%;
    transform: translate(-50%, -50%);
  }

  :host([pressed]) .tooltip {
    opacity: 1;
  }
`;
