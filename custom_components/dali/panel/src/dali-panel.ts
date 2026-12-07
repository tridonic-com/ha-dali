import {
  mdiAlertCircleOutline,
  mdiCheck,
  mdiGestureTapButton,
  mdiLightbulbGroup,
  mdiLightbulbOutline,
  mdiRefresh,
} from "@mdi/js";
import type { TemplateResult } from "lit";
import { css, html, LitElement, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";

// The DALI config panel ships with the ha-dali custom integration, so it cannot
// rely on frontend translations and bundles its own English strings here.

interface DaliGear {
  address: number;
  name: string;
  model: string;
  device_types: number[];
  level: number | null;
  min_level: number | null;
  max_level: number | null;
  available: boolean;
}

interface DaliControlDevice {
  address: number;
  name: string;
  model: string;
  available: boolean;
}

interface DaliInterface {
  config_entry_id: string;
  title: string;
  label: string;
  connected: boolean;
  gear: DaliGear[];
  control_devices: DaliControlDevice[];
}

// Minimal view of the Home Assistant object the panel receives as a property.
interface HomeAssistant {
  callWS<T>(msg: Record<string, unknown>): Promise<T>;
}

// IEC 62386 control-gear device types. The IEC part specifying device type DTn
// is part 2(01+n), e.g. DT6 -> IEC 62386-207.
const DEVICE_TYPE_NAMES: Record<number, string> = {
  6: "LED module",
};

const deviceTypeLabel = (deviceType: number): string =>
  DEVICE_TYPE_NAMES[deviceType]
    ? `${DEVICE_TYPE_NAMES[deviceType]} (DT${deviceType}, IEC 62386-${201 + deviceType})`
    : `Device type ${deviceType}`;

const fireNotification = (node: HTMLElement, message: string): void => {
  node.dispatchEvent(
    new CustomEvent("hass-notification", {
      bubbles: true,
      composed: true,
      detail: { message },
    })
  );
};

@customElement("dali-config-dashboard")
export class DaliConfigDashboard extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;

  @property({ type: Boolean }) public narrow = false;

  @state() private _interfaces?: DaliInterface[];

  @state() private _error?: string;

  @state() private _rescanning = new Set<string>();

  protected firstUpdated(): void {
    this._fetchInterfaces();
  }

  private async _fetchInterfaces(): Promise<void> {
    try {
      const { interfaces } = await this.hass.callWS<{
        interfaces: DaliInterface[];
      }>({ type: "dali/interfaces" });
      this._interfaces = interfaces;
      this._error = undefined;
    } catch (err: any) {
      this._error = err.message || String(err);
    }
  }

  protected render(): TemplateResult {
    return html`
      <hass-subpage
        .hass=${this.hass}
        .narrow=${this.narrow}
        header="DALI"
        back-path="/config/connectivity"
      >
        <ha-icon-button
          slot="toolbar-icon"
          label="Refresh"
          .path=${mdiRefresh}
          @click=${this._fetchInterfaces}
        ></ha-icon-button>
        <div class="container">${this._renderContent()}</div>
      </hass-subpage>
    `;
  }

  private _renderContent(): TemplateResult {
    if (this._error !== undefined) {
      return html`
        <ha-alert alert-type="error" title="Failed to load DALI interfaces">
          ${this._error}
        </ha-alert>
      `;
    }

    if (!this._interfaces) {
      return html`<div class="loading"><ha-spinner></ha-spinner></div>`;
    }

    if (!this._interfaces.length) {
      return html`
        <ha-card>
          <div class="card-content">
            <div class="empty">No DALI interfaces are configured.</div>
          </div>
        </ha-card>
      `;
    }

    return html`${this._interfaces.map((iface) =>
      this._renderInterface(iface)
    )}`;
  }

  private _renderInterface(iface: DaliInterface): TemplateResult {
    const status = iface.connected ? "ok" : "disconnected";
    const rescanning = this._rescanning.has(iface.config_entry_id);
    const gearSummary = `${iface.gear.length} control gear`;
    const controlSummary = `${iface.control_devices.length} control devices`;

    return html`
      <ha-card>
        <div class="card-content">
          <div class="heading">
            <div class="icon ${status}">
              <ha-svg-icon
                .path=${iface.connected ? mdiCheck : mdiAlertCircleOutline}
              ></ha-svg-icon>
            </div>
            <div class="details">
              ${iface.label}
              <br />
              <small>
                ${iface.connected ? "Connected" : "Disconnected"} ·
                ${gearSummary}
                ${iface.control_devices.length
                  ? html`· ${controlSummary}`
                  : nothing}
              </small>
            </div>
            <ha-svg-icon class="logo" .path=${mdiLightbulbGroup}></ha-svg-icon>
          </div>
        </div>
        ${iface.gear.length || iface.control_devices.length
          ? html`<div class="items">
              ${iface.gear.map((gear) => this._renderGear(gear))}
              ${iface.control_devices.map((device) =>
                this._renderControlDevice(device)
              )}
            </div>`
          : html`<div class="card-content">
              <div class="empty">No control gear found on this bus.</div>
            </div>`}
        <div class="card-actions">
          <ha-button
            size="s"
            .configEntryId=${iface.config_entry_id}
            .disabled=${rescanning || !iface.connected}
            @click=${this._rescan}
          >
            ${rescanning ? "Rescanning…" : "Rescan bus"}
          </ha-button>
        </div>
      </ha-card>
    `;
  }

  private _renderGear(gear: DaliGear): TemplateResult {
    const deviceTypes = gear.device_types
      .map((deviceType) => deviceTypeLabel(deviceType))
      .join(", ");

    return html`
      <div class="row">
        <ha-svg-icon
          class=${gear.available ? "" : "unavailable"}
          .path=${mdiLightbulbOutline}
        ></ha-svg-icon>
        <div class="row-text">
          <div class="headline">A${gear.address} · ${gear.name}</div>
          <div class="supporting">
            ${gear.available ? deviceTypes : "Unavailable"}
          </div>
        </div>
        ${gear.available && gear.level !== null
          ? html`<div class="level">
              ${Math.round((gear.level / 255) * 100)}%
            </div>`
          : nothing}
      </div>
    `;
  }

  private _renderControlDevice(device: DaliControlDevice): TemplateResult {
    return html`
      <div class="row">
        <ha-svg-icon
          class=${device.available ? "" : "unavailable"}
          .path=${mdiGestureTapButton}
        ></ha-svg-icon>
        <div class="row-text">
          <div class="headline">A${device.address} · ${device.name}</div>
          <div class="supporting">
            ${device.available ? "Control device" : "Unavailable"}
          </div>
        </div>
      </div>
    `;
  }

  private async _rescan(ev: Event): Promise<void> {
    const configEntryId = (ev.currentTarget as any).configEntryId as string;
    this._rescanning = new Set(this._rescanning).add(configEntryId);
    try {
      const { interfaces } = await this.hass.callWS<{
        interfaces: DaliInterface[];
      }>({ type: "dali/rescan", config_entry_id: configEntryId });
      this._interfaces = interfaces;
    } catch (err: any) {
      fireNotification(this, `Rescan failed: ${err.message || err}`);
    } finally {
      const rescanning = new Set(this._rescanning);
      rescanning.delete(configEntryId);
      this._rescanning = rescanning;
    }
  }

  static styles = css`
    .container {
      padding: 8px 16px 16px;
    }
    ha-card,
    ha-alert {
      display: block;
      margin: 0 auto 16px;
      max-width: 600px;
    }
    ha-card:first-child {
      margin-top: 24px;
    }
    .loading {
      display: flex;
      justify-content: center;
      padding: 48px 0;
    }
    .heading {
      display: flex;
      align-items: center;
      column-gap: 16px;
    }
    .heading .logo {
      margin-inline-start: auto;
      --mdc-icon-size: 40px;
    }
    .heading .icon {
      position: relative;
      border-radius: 20px;
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      flex-shrink: 0;
      --icon-color: var(--primary-color);
    }
    .heading .icon.ok {
      --icon-color: var(--success-color);
    }
    .heading .icon.disconnected {
      --icon-color: var(--warning-color);
    }
    .heading .icon::before {
      display: block;
      content: "";
      position: absolute;
      inset: 0;
      background-color: var(--icon-color);
      opacity: 0.2;
    }
    .heading .icon ha-svg-icon {
      color: var(--icon-color);
      width: 24px;
      height: 24px;
    }
    .heading .details {
      font-size: 20px;
      line-height: 1.2;
      color: var(--primary-text-color);
    }
    .heading small {
      font-size: 14px;
      line-height: 1.2;
      letter-spacing: 0.25px;
      color: var(--secondary-text-color);
    }
    .items {
      border-top: 1px solid var(--divider-color);
    }
    .row {
      display: flex;
      align-items: center;
      column-gap: 16px;
      padding: 8px 16px;
    }
    .row ha-svg-icon {
      flex-shrink: 0;
      color: var(--primary-text-color);
    }
    .row .unavailable {
      color: var(--disabled-text-color);
    }
    .row-text {
      flex: 1;
      min-width: 0;
    }
    .row .headline {
      color: var(--primary-text-color);
    }
    .row .supporting {
      font-size: 14px;
      color: var(--secondary-text-color);
    }
    .level {
      color: var(--secondary-text-color);
      font-size: 14px;
    }
    .empty {
      padding: 16px;
      color: var(--secondary-text-color);
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "dali-config-dashboard": DaliConfigDashboard;
  }
}
