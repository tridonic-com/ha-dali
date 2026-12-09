<div align="center">
<a href="https://www.tridonic.com/"><img alt="Tridonic DALI Logo" src="https://raw.githubusercontent.com/tridonic-com/ha-dali/main/icon.png" width=128></a>
</div>
</center>

# Tridonic DALI

[![HACS](https://github.com/tridonic-com/ha-dali/actions/workflows/hacs.yml/badge.svg)](https://github.com/tridonic-com/ha-dali/actions/workflows/hacs.yml)
[![Hassfest](https://github.com/tridonic-com/ha-dali/actions/workflows/hassfest.yml/badge.svg)](https://github.com/tridonic-com/ha-dali/actions/workflows/hassfest.yml)
[![Release](https://img.shields.io/github/v/release/tridonic-com/ha-dali?sort=semver)](https://github.com/tridonic-com/ha-dali/releases)
[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://github.com/tridonic-com/ha-dali#readme)
[![License](https://img.shields.io/github/license/tridonic-com/ha-dali)](LICENSE)

Distribution of the **Tridonic DALI** Home Assistant integration through the
Home Assistant marketplace. It supports the Lunatone DALI2-USB serial dongle
(USB `17B5:0201`) and the Tridonic/Lunatone DALI-USB (HID) interface
(USB `17B5:0020`; see [DALI-USB (HID) interface](#dali-usb-hid-interface)).

The **DALI** integration connects Home Assistant directly to a
[DALI](https://www.dali-alliance.org/) (Digital Addressable Lighting Interface)
bus through a USB interface, such as the Lunatone USB-DALI2 or the
Tridonic/Lunatone DALI-USB. DALI is the open
[IEC 62386](https://www.dali-alliance.org/) lighting control standard, and the
DALI Alliance certifies a large range of interoperable
[products](https://www.dali-alliance.org/products) from many manufacturers.

Unlike the [Lunatone](https://www.home-assistant.io/integrations/lunatone/) and
[Sunricher DALI](https://www.home-assistant.io/integrations/sunricher_dali/) integrations, which talk to a
networked DALI gateway over your local network, this integration drives a DALI
interface that is plugged directly into the Home Assistant host over USB and
speaks the DALI protocol on the bus itself.

Use it to control dimmable and tunable white DALI luminaires from Home
Assistant, monitor self-contained emergency lighting and run its tests, react to
DALI-2 pushbuttons and occupancy sensors, and read light, temperature, and other
DALI-2 sensor values. It also helps you look after the installation itself: it
reports failing lamps and control gear, tracks operating hours and energy, and
assigns short addresses to new devices.

![The Tridonic DALI integration showing the DALI-USB interface with its discovered DALI control gear and DALI-2 control devices](docs/images/dali-integration-page.png)

## Supported devices

The integration supports these DALI USB interfaces:

- **Lunatone USB-DALI2** (USB ID `17B5:0201`). It connects as a serial device and is discovered automatically when you plug it in.
- **[Tridonic/Lunatone DALI-USB](https://www.tridonic.com/en/int/product/13166)** (USB ID `17B5:0020`). It connects as a HID device, is supported on Linux hosts only, and needs a udev rule so that Home Assistant can access it. For details, see [DALI-USB (HID) interface](#dali-usb-hid-interface).

On the DALI bus, the integration supports:

- Dimmable control gear: LED modules (device type 6) and the other dimmable device types, such as fluorescent, halogen, and incandescent lamp control gear (device types 0, 2, 3, 4, and 5), including gear that reports no device type.
- Color control gear (device type 8) with tunable white or CIE xy color.
- Switching control gear (device type 7), such as relays, as on/off lights.
- Self-contained emergency control gear (device type 1).
- DALI-2 input devices: pushbuttons (IEC 62386-301), occupancy sensors (IEC 62386-303), light sensors (IEC 62386-304), and general sensors (IEC 62386-306).

The integration has been tested with a Lunatone USB-DALI2 interface and multiple Tridonic devices on the DALI bus.

### Finding DALI products

[Tridonic](https://www.tridonic.com/) offers a broad range of DALI control gear
and devices. Use the Tridonic Product Finder to browse compatible products:

- [DALI LED drivers](https://www.tridonic.com/en/int/product-finder/led-drivers?filterParams=category=PC_LED_DRIVERS%26DIMMING_INTERFACE=DALI%257CDALI%2BDT6%257CDALI%2BDT8&currentPage=1)
- [DALI emergency lighting](https://www.tridonic.com/en/int/product-finder/emergency-lighting?filterParams=category=PC_EMERGENCY_LIGHTING%26INTERFACE=DALI%257CDALI-2&currentPage=1)
- [DALI controls and sensors](https://www.tridonic.com/en/int/product-finder/controls-connectivity?filterParams=category=PC_CONTROLS_CONNECTIVITY%26INTERFACE=DALI-2%257CDALI&currentPage=1)

Products are available from the [Tridonic eShop](https://www.tridonic.com/en/int/services/tridonic-eshop) and from Tridonic distributors.

## Unsupported devices

- DALI gateways that connect over the network. Use the [Lunatone](https://www.home-assistant.io/integrations/lunatone/) or [Sunricher DALI](https://www.home-assistant.io/integrations/sunricher_dali/) integration for those.
- DALI USB interfaces other than the two listed in [Supported devices](#supported-devices).

## Requirements

- A running Home Assistant instance (OS, Container, or Supervised recommended).
- The Home Assistant Marketplace ([HACS](https://hacs.xyz)), available under
  **Settings > Marketplace**.
- Network access on the Home Assistant host (first setup installs `python-dali`
  from PyPI via pip).

## Prerequisites

Before setting up the DALI integration, ensure you have:

1. A supported DALI USB interface connected to the Home Assistant host.
2. Your DALI control gear wired to the bus and the bus powered. The interface
   can power the bus itself if it has a built-in supply; otherwise use an
   external DALI bus power supply.
3. For the Tridonic/Lunatone DALI-USB (HID) interface only: a udev rule on the host that gives Home Assistant access to the interface (see [DALI-USB (HID) interface](#dali-usb-hid-interface)). The USB-DALI2 serial interface does not need this step.

## Install

This integration is **not** in the HACS default marketplace, so add it as a
custom repository:

1. In the Home Assistant Marketplace (**Settings > Marketplace**), open the
   three-dot menu → **Custom repositories**, add this repository's URL with
   category **Integration**, or use the button below:

   [![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=tridonic-com&repository=ha-dali&category=integration)

2. Search for **Tridonic DALI**, install it, then **restart Home Assistant**.
3. Plug in the DALI-USB dongle. Go to **Settings → Devices & Services → Add
   Integration → Tridonic DALI** and follow the config flow.

On first setup Home Assistant installs the released
[`python-dali`](https://pypi.org/project/python-dali/) dependency from PyPI via
pip; this can take a minute and requires network access.

## DALI-USB (HID) interface

The serial USB-DALI2 (`17B5:0201`) appears as `/dev/ttyACM*` and works without
extra setup. The Tridonic/Lunatone **DALI-USB (HID)** interface (`17B5:0020`) is
different: Linux only lets the `root` user open HID devices, exposing it as a
root-only `/dev/hidraw*` node, so Home Assistant cannot open it until you grant
access with a udev rule on the Linux host the interface is plugged into. If Home
Assistant runs in a container on that host, also pass the device through to the
container.

The quickest way is the bundled script, run once on the host the interface is
plugged into (Home Assistant Core/venv, Container, or Supervised, including
WSL2):

```bash
sudo ./scripts/install-udev.sh
```

It installs `/etc/udev/rules.d/50-dali-hid.rules`, makes the device readable by
the `dialout` group, and creates a stable `/dev/dali/daliusb-<serial>` symlink.
To do the same by hand:

1. Create the file `/etc/udev/rules.d/50-dali-hid.rules` with the following content:

   ```text
   SUBSYSTEMS=="usb", SUBSYSTEM=="hidraw", \
     ATTRS{idVendor}=="17b5", ATTRS{idProduct}=="0020", \
     MODE="660", GROUP="dialout", SYMLINK+="dali/daliusb-%s{serial}"
   ```

   The rule makes the interface accessible to the `dialout` group and adds a stable name for it under `/dev/dali/`, based on its serial number.
2. Reload the udev rules:

   ```shell
   sudo udevadm control --reload
   sudo udevadm trigger --subsystem-match=hidraw
   ```

3. Add the user that runs Home Assistant to the `dialout` group, for example with `sudo usermod -aG dialout homeassistant`.
4. Unplug the interface and plug it back in, then restart Home Assistant.

> For a Container install, run the script (or add the rule) on the host, then
> pass the device into the container (for example
> `--device=/dev/dali/daliusb-<serial>`).
>
> Home Assistant OS is the exception: you cannot add a host udev rule there, so
> the DALI-USB (HID) interface is not supported. Use the serial USB-DALI2
> interface instead.

## Configuration

To add this integration, go to **Settings > Devices & Services**, select **Add
Integration**, and choose **DALI**.

When a USB-DALI2 interface is plugged in, Home Assistant discovers it automatically. You can also add it manually by selecting its serial port.

The DALI-USB (HID) interface is not discovered automatically. When you add the integration manually and Home Assistant finds a DALI-USB, it asks you to choose between **Serial (USB-DALI2)** and **DALI-USB (HID)**. If no DALI-USB is found, Home Assistant goes straight to the serial port selection.

Configuration options:

- **Serial port** — For the USB-DALI2 interface: the serial port it is connected to, for example `/dev/ttyACM0`. When the interface is discovered over USB, this is filled in for you.
- **DALI-USB interface** — For the DALI-USB (HID) interface: the interface to connect to. When the udev rule is installed, it is listed with its serial number, for example **DALI-USB (12345)**.
- **Provide DALI bus power** — Whether Home Assistant should power the DALI bus from the interface. Only offered for interfaces that have a switchable bus supply, which always includes the DALI-USB. Leave this off if the bus is powered externally, to avoid two power supplies on the bus.

## Supported functionality

Once the integration is set up, its lights, sensors, and buttons behave like any
other Home Assistant entities and can be placed on your dashboards. The Office
area below combines DALI lights and a scene with emergency-gear test sensors and
DALI-2 sensor readings.

![An Office area dashboard with DALI lights, a scene, emergency-gear test sensors, and DALI-2 sensor readings](docs/images/dali-integration-room.png)

### Entities

#### Binary sensors

- **Problem**
  - **Description**: Reports failure conditions a control gear exposes in its
    control-gear and light-source diagnostics (IEC 62386 memory banks 205 and
    206 / DiiA Part 253), such as control-gear or light-source failures.
  - **Available for devices**: Control gear that implements the Part 253
    diagnostics memory banks.

- **Emergency status and failures**
  - **Description**: Reports the status and failure bits of self-contained
    emergency control gear (IEC 62386-202 memory bank 208), such as battery,
    lamp, and test failures.
  - **Available for devices**: DALI self-contained emergency control gear
    (device type 1).

  ![A self-contained emergency lighting control gear (DT1) with its test controls and emergency sensors such as battery charge and lamp times](docs/images/dali-integration-dt1.png)

- **Occupancy**
  - **Description**: Reports occupancy detected by a DALI-2 occupancy/movement
    input device (IEC 62386-303).
  - **Available for devices**: DALI-2 control devices with an occupancy sensor
    instance.

#### Events

- **Pushbutton**
  - **Description**: Fires events for DALI-2 pushbutton input devices
    (IEC 62386-301), such as press, release, and long-press.
  - **Available for devices**: DALI-2 control devices with a pushbutton
    instance.

![A DALI-2 control device combining a push button, occupancy sensor, and light sensor, with its latest pushbutton events](docs/images/dali-integration-sensor.png)

#### Lights

- **Brightness**
  - **Description**: Turn dimmable LED control gear on and off and set its
    brightness. The integration follows the gear's configured dimming curve
    (logarithmic or linear) when translating between Home Assistant brightness
    and the DALI arc-power level.
  - **Available for devices**: Dimmable DALI control gear (device types 0, 2,
    3, 4, 5, 6, and 8, or gear that reports no device type), and
    self-contained emergency control gear (device type 1) that can also be
    controlled outside an emergency, such as maintained emergency luminaires.

- **On/off**
  - **Description**: Switch switching control gear, such as a relay, on and
    off.
  - **Available for devices**: DALI switching control gear of device type 7
    (IEC 62386-208) that does not also implement a dimmable device type.

- **Color temperature**
  - **Description**: Set the color temperature of color control gear, within the
    gear's configured (or physical) warmest/coolest limits.
  - **Available for devices**: DALI color control gear of device type 8
    (IEC 62386-209) that support tunable white.

- **XY color**
  - **Description**: Set the CIE xy color of color control gear.
  - **Available for devices**: DALI color control gear of device type 8
    (IEC 62386-209) that support xy color.

![The light more-info dialog of a DT8 colour control gear, with its brightness slider and colour-temperature presets](docs/images/dali-integration-dt8.png)

![The device page of a DT6/DT8 control gear, with its configuration numbers and selects (fade time, fade rate, levels) and diagnostic sensors](docs/images/dali-integration-dt6.png)

#### Sensors

Diagnostic sensors expose the identification data a control gear reports in its
memory banks, for example its GTIN, identification number, serial and batch
number, firmware and hardware version, DALI short address, and — for devices
that provide it — luminaire information (IEC 62386-102 memory bank 1 / DiiA
Part 251). Most of these are disabled by default.

For control gear that implements the DiiA extended memory banks, additional
sensors expose control-gear and light-source **diagnostics** (memory banks 205
and 206 / Part 253) such as operating times, start counters and temperatures,
luminaire **maintenance** / rated life (memory bank 207 / Part 253), and active
**energy** (memory bank 202 / Part 252).

Self-contained emergency control gear (device type 1) additionally exposes
**emergency** sensors such as the emergency mode, battery charge, and the
various test durations and counters.

DALI-2 input devices with sensor instances provide measurement sensors:
**illuminance** (IEC 62386-304 light sensors) and the IEC 62386-306 general
sensors — **temperature**, **humidity**, **atmospheric pressure**, **CO₂**,
**volatile organic compounds**, **air quality index**, and **sound pressure
level** — each mapped to the matching device class and unit.

![An airASPECT general-purpose sensor exposing air quality index, atmospheric pressure, CO₂, humidity, and temperature](docs/images/dali-integration-airaspect.png)

![A sonuSENSE general-purpose sensor exposing the sound pressure level](docs/images/dali-integration-sonusense.png)

A dashboard built from these sensor entities, with gauges for the airASPECT air
quality and sonuSENSE sound pressure and history for the DALI-2 occupancy and
illuminance sensors:

![A sensor dashboard with gauges and history charts for the airASPECT, sonuSENSE, and occupancy/illuminance sensors](docs/images/dali-integration-dashbaord.png)

#### Numbers

Configuration entities let you adjust a control gear's **minimum level**,
**maximum level**, **system failure level**, and **extended fade time**.

#### Selects

Configuration entities let you adjust a control gear's **fade time** and
**fade rate**.

#### Buttons

- **Identify**
  - **Description**: Flash a control gear or control device so you can locate it
    physically.
- **Search for devices**
  - **Description**: Scan the DALI bus for addressed DALI-2 control devices,
    such as pushbuttons and sensors. Control devices are otherwise only found
    when the integration starts. New control gear is found by the regular
    5-minute bus scan.
- **Emergency commands**
  - **Description**: Start and stop the emergency function and duration tests
    and other emergency commands on self-contained emergency control gear.
  - **Available for devices**: DALI self-contained emergency control gear
    (device type 1).

## DALI automation examples

Once your DALI lights and DALI-2 input devices are in Home Assistant, you can automate them like any other entity. Here are a few ideas to get you started. Replace the entity IDs in the examples with the ones of your own devices.

### Automation: Turn on the light when occupancy is detected

Use a DALI-2 occupancy sensor to turn on a light when someone enters a room.

- **Trigger**: State of the occupancy binary sensor changes to **Detected**
- **Action**: Turn on light

<details>
<summary>YAML example for turning on a light on occupancy</summary>

```yaml
alias: "Turn on the corridor light when occupancy is detected"
triggers:
  - trigger: state
    entity_id: binary_sensor.corridor_sensor_occupancy
    to: "on"
actions:
  - action: light.turn_on
    target:
      entity_id: light.corridor_ceiling
```

</details>

### Automation: Toggle a light with a DALI-2 pushbutton

Use a short press on a DALI-2 pushbutton to switch a light on or off. The pushbutton is an event entity, so the automation reacts to each new event and checks its event type.

- **Trigger**: State of the push button event entity changes
- **Condition**: The **Event type** attribute of the push button is **Short press**
- **Action**: Toggle light

<details>
<summary>YAML example for toggling a light with a pushbutton</summary>

```yaml
alias: "Toggle the office light with the wall pushbutton"
triggers:
  - trigger: state
    entity_id: event.office_wall_switch_push_button_0
    not_from:
      - "unavailable"
      - "unknown"
conditions:
  - condition: state
    entity_id: event.office_wall_switch_push_button_0
    attribute: event_type
    state: short_press
actions:
  - action: light.toggle
    target:
      entity_id: light.office_ceiling
```

</details>

## Data updates

The integration polls the control gear it knows about every 30 seconds to update their state, so changes made by a wall switch or another DALI controller show up within that time. Every 5 minutes, it scans all 64 short addresses to find new or removed control gear and re-reads their configuration. The energy and diagnostics values of the extended memory banks are read every 15 minutes. Identification, luminaire, and maintenance data rarely change, so they are read once when the control gear is found.

Pushbutton presses and occupancy changes from DALI-2 input devices are not polled. The integration listens to the bus and updates these entities as soon as the input device reports a change.

## Known limitations

- The DALI-USB (HID) interface is supported on Linux hosts only and is not discovered automatically. It needs the udev rule described in [DALI-USB (HID) interface](#dali-usb-hid-interface), which you cannot install on Home Assistant OS. On Home Assistant OS, use the USB-DALI2 interface.
- A DALI bus has 64 short addresses. If all of them are in use, Home Assistant cannot assign an address to additional control gear.
- DALI groups and scenes are not exposed. Each control gear is controlled individually by its short address.
- Manufacturer and product names are not part of the standard DALI memory bank. Home Assistant shows the GTIN as the model ID when the gear provides it.
- Pushbuttons are event entities. They report presses from the bus, but you cannot press them from Home Assistant.

## Troubleshooting

### The bus is not powered

If the DALI bus has no power, Home Assistant raises a repair issue that offers to power the bus from the interface, when the interface supports it. If the bus is powered externally, check the external DALI bus power supply.

If the interface reports that its bus power supply is overloaded, Home Assistant raises a repair issue to let you know. Check the bus wiring for a short circuit, and make sure the interface's supply is not used together with an external DALI bus power supply.

### Cannot access the DALI-USB (HID) interface

If Home Assistant cannot open the DALI-USB, it shows a **Cannot access the DALI-USB (HID) interface** repair in **Settings > System > Repairs**. This means the udev rule is missing or the Home Assistant user is not in the `dialout` group.

1. Follow the steps in [DALI-USB (HID) interface](#dali-usb-hid-interface).
2. Unplug the interface and plug it back in.

Home Assistant keeps retrying in the background and removes the repair once it can open the interface.

### The DALI-USB (HID) interface is not offered

If adding the integration only shows the serial port selection, Home Assistant did not find a DALI-USB.

- Make sure the interface is plugged in to the Home Assistant host. If you run Home Assistant in a virtual machine or a container, confirm that the USB device is passed through to it.
- Unplug the interface, plug it back in, and add the integration again.

If the DALI-USB is offered but selecting it shows **Failed to connect**, Home Assistant cannot open the interface. Install the udev rule described in [DALI-USB (HID) interface](#dali-usb-hid-interface).

### Control gear is not addressed

Control gear without a DALI short address cannot be controlled. When Home
Assistant detects unaddressed control gear or control devices, it raises a repair
issue that offers to assign short addresses. If two or more control gear share
the same short address, a repair issue offers to resolve the address collision.

## Removing the integration

This integration follows standard integration removal. No extra steps are
required: delete it from **Settings > Devices & Services**.

## Updating

HACS offers updates when a new release is published here. Update from HACS, then
restart Home Assistant.

## Libraries

This integration drives the DALI bus through the
[`python-dali`](https://github.com/sde1000/python-dali) library and its
[`dali-drivers`](https://github.com/sde1000/dali-drivers) interface drivers.
