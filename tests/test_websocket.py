"""Test the DALI panel WebSocket API."""

from unittest.mock import patch

from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.typing import WebSocketGenerator

from custom_components.dali.const import DOMAIN
from homeassistant.const import CONF_DEVICE
from homeassistant.core import HomeAssistant

from .conftest import FakeDaliDriver


async def _setup_entry(
    hass: HomeAssistant, fake_dali_driver: FakeDaliDriver
) -> MockConfigEntry:
    entry = MockConfigEntry(
        domain=DOMAIN, data={CONF_DEVICE: "/dev/ttyACM0"}, title="USB-DALI2"
    )
    entry.add_to_hass(hass)
    with patch("custom_components.dali.DriverLubaRs232", return_value=fake_dali_driver):
        assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


async def test_list_interfaces(
    hass: HomeAssistant,
    hass_ws_client: WebSocketGenerator,
    fake_dali_driver: FakeDaliDriver,
) -> None:
    """The interfaces command reports the configured bus and its gear."""
    entry = await _setup_entry(hass, fake_dali_driver)

    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "dali/interfaces"})
    msg = await client.receive_json()

    assert msg["success"]
    interfaces = msg["result"]["interfaces"]
    assert len(interfaces) == 1

    interface = interfaces[0]
    assert interface["config_entry_id"] == entry.entry_id
    assert interface["title"] == "USB-DALI2"
    assert interface["connected"] is True
    assert [gear["address"] for gear in interface["gear"]] == [0, 1, 2]
    gear = interface["gear"][0]
    assert gear["available"] is True
    assert gear["model"]
    assert set(gear) == {
        "address",
        "name",
        "model",
        "device_types",
        "level",
        "min_level",
        "max_level",
        "available",
    }


async def test_rescan(
    hass: HomeAssistant,
    hass_ws_client: WebSocketGenerator,
    fake_dali_driver: FakeDaliDriver,
) -> None:
    """The rescan command rescans the bus and returns the refreshed list."""
    entry = await _setup_entry(hass, fake_dali_driver)

    client = await hass_ws_client(hass)
    await client.send_json_auto_id(
        {"type": "dali/rescan", "config_entry_id": entry.entry_id}
    )
    msg = await client.receive_json()

    assert msg["success"]
    assert len(msg["result"]["interfaces"]) == 1


async def test_rescan_unknown_entry(
    hass: HomeAssistant,
    hass_ws_client: WebSocketGenerator,
    fake_dali_driver: FakeDaliDriver,
) -> None:
    """Rescanning an unknown interface returns a not-found error."""
    await _setup_entry(hass, fake_dali_driver)

    client = await hass_ws_client(hass)
    await client.send_json_auto_id(
        {"type": "dali/rescan", "config_entry_id": "does-not-exist"}
    )
    msg = await client.receive_json()

    assert not msg["success"]
    assert msg["error"]["code"] == "not_found"
