"""WebSocket API backing the DALI config panel."""

from typing import Any

import probatio

from homeassistant.components import websocket_api
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import device_registry as dr

from .const import CONTROL_DEVICE_ID_INFIX, DOMAIN, GEAR_ID_INFIX
from .coordinator import DaliConfigEntry, DaliCoordinator


@callback
def async_register_websocket_commands(hass: HomeAssistant) -> None:
    """Register the DALI panel WebSocket commands."""
    websocket_api.async_register_command(hass, ws_list_interfaces)
    websocket_api.async_register_command(hass, ws_rescan)


def _loaded_entries(hass: HomeAssistant) -> list[DaliConfigEntry]:
    return [
        entry
        for entry in hass.config_entries.async_entries(DOMAIN)
        if entry.state is ConfigEntryState.LOADED
    ]


def _devices_by_address(
    dev_reg: dr.DeviceRegistry, entry_id: str, infix: str
) -> dict[int, dr.DeviceEntry]:
    """Map short address to its device-registry entry for one kind of device."""
    prefix = f"{entry_id}_{infix}_"
    devices: dict[int, dr.DeviceEntry] = {}
    for device in dr.async_entries_for_config_entry(dev_reg, entry_id):
        for domain, identifier in device.identifiers:
            if domain != DOMAIN or not identifier.startswith(prefix):
                continue
            suffix = identifier.removeprefix(prefix)
            if suffix.isdigit():
                devices[int(suffix)] = device
    return devices


def _interface_payload(
    hass: HomeAssistant, entry: DaliConfigEntry, dev_reg: dr.DeviceRegistry
) -> dict[str, Any]:
    coordinator: DaliCoordinator = entry.runtime_data
    data = coordinator.data or {}

    gear_devices = _devices_by_address(dev_reg, entry.entry_id, GEAR_ID_INFIX)
    gear = []
    for address in sorted(gear_devices):
        device = gear_devices[address]
        gear_data = data.get(address)
        gear.append(
            {
                "address": address,
                "name": device.name_by_user or device.name or f"Gear {address}",
                "model": device.model or "",
                "device_types": (
                    list(gear_data.device_types) if gear_data is not None else []
                ),
                "level": gear_data.level if gear_data is not None else None,
                "min_level": gear_data.min_level if gear_data is not None else None,
                "max_level": gear_data.max_level if gear_data is not None else None,
                "available": address in data,
            }
        )

    responding = {addr for addr, _instance, _type in coordinator.device_instances}
    control_devices = _devices_by_address(
        dev_reg, entry.entry_id, CONTROL_DEVICE_ID_INFIX
    )
    controls = [
        {
            "address": address,
            "name": device.name_by_user or device.name or f"Device {address}",
            "model": device.model or "",
            "available": address in responding,
        }
        for address, device in sorted(control_devices.items())
    ]

    return {
        "config_entry_id": entry.entry_id,
        "title": entry.title,
        "label": coordinator.hub_device_info(entry.entry_id, entry.title).get("name")
        or entry.title,
        "connected": coordinator.last_update_success,
        "gear": gear,
        "control_devices": controls,
    }


def _interfaces(hass: HomeAssistant) -> list[dict[str, Any]]:
    dev_reg = dr.async_get(hass)
    return [_interface_payload(hass, entry, dev_reg) for entry in _loaded_entries(hass)]


@websocket_api.websocket_command({probatio.Required("type"): "dali/interfaces"})
@callback
def ws_list_interfaces(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """List configured DALI interfaces and their devices."""
    connection.send_result(msg["id"], {"interfaces": _interfaces(hass)})


@websocket_api.websocket_command(
    {
        probatio.Required("type"): "dali/rescan",
        probatio.Required("config_entry_id"): str,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_rescan(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Rescan the bus of one DALI interface, then return the refreshed list."""
    entry = hass.config_entries.async_get_entry(msg["config_entry_id"])
    if (
        entry is None
        or entry.domain != DOMAIN
        or entry.state is not ConfigEntryState.LOADED
    ):
        connection.send_error(
            msg["id"], websocket_api.ERR_NOT_FOUND, "DALI interface not found"
        )
        return

    coordinator: DaliCoordinator = entry.runtime_data
    await coordinator.async_discover_control_devices()
    await coordinator.async_request_refresh()

    connection.send_result(msg["id"], {"interfaces": _interfaces(hass)})
