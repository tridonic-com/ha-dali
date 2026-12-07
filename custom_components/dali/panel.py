"""Register the DALI config panel and the static assets serving it."""

import inspect
from pathlib import Path
from typing import Any

from homeassistant.components import frontend
from homeassistant.components.http import StaticPathConfig
from homeassistant.core import HomeAssistant

from .const import DOMAIN
from .websocket import async_register_websocket_commands

PANEL_URL_PATH = "dali"
PANEL_STATIC_URL = "/dali_panel"
PANEL_MODULE_URL = f"{PANEL_STATIC_URL}/dali-panel.js"
PANEL_WEBCOMPONENT = "dali-config-dashboard"
PANEL_TITLE = "DALI"
PANEL_ICON = "mdi:lightbulb-group"
PANEL_DESCRIPTION = "DALI lighting bus — control gear, sensors and diagnostics"

_FRONTEND_SET_UP = f"{DOMAIN}_frontend_set_up"


async def async_setup_frontend(hass: HomeAssistant) -> None:
    """Serve the panel assets and register the panel and its WebSocket API once."""
    if hass.data.get(_FRONTEND_SET_UP):
        return
    hass.data[_FRONTEND_SET_UP] = True

    async_register_websocket_commands(hass)

    panel_dir = Path(__file__).parent / "panel"
    await hass.http.async_register_static_paths(
        [StaticPathConfig(PANEL_STATIC_URL, str(panel_dir), False)]
    )

    kwargs: dict[str, Any] = {
        "frontend_url_path": PANEL_URL_PATH,
        "sidebar_title": PANEL_TITLE,
        "sidebar_icon": PANEL_ICON,
        "require_admin": True,
        "config_panel_domain": DOMAIN,
        "show_in_sidebar": False,
        "config": {
            "_panel_custom": {
                "name": PANEL_WEBCOMPONENT,
                "module_url": PANEL_MODULE_URL,
                "embed_iframe": False,
                "trust_external": False,
            },
            # Rendered as the secondary line of the Settings > Connectivity row.
            "description": PANEL_DESCRIPTION,
        },
    }
    # config_panel_section lists the panel under Settings > Connectivity. It is
    # only available in newer Home Assistant; fall back to a plain config panel.
    if (
        "config_panel_section"
        in inspect.signature(frontend.async_register_built_in_panel).parameters
    ):
        kwargs["config_panel_section"] = "connectivity"

    frontend.async_register_built_in_panel(hass, "custom", **kwargs)
