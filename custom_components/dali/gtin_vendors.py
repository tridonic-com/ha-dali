"""Map a GTIN prefix to the vendor that owns it.

A DALI bus unit reports its GTIN in memory bank 0, but not a vendor name. The
leading digits of a GTIN are the GS1 company prefix, which is assigned to a
single manufacturer, so a known prefix identifies the vendor.

Add a new entry to ``GTIN_PREFIX_VENDORS`` to name another manufacturer; the
longest matching prefix wins, so a more specific prefix can override a broader
one.
"""

# Ordered longest-prefix-last is not required; lookup picks the longest match.
GTIN_PREFIX_VENDORS: dict[str, str] = {
    "9006210": "Tridonic GmbH & Co. KG",
}


def vendor_for_gtin(gtin: int | None) -> str | None:
    """Return the vendor whose GS1 prefix the GTIN starts with, else ``None``."""
    if gtin is None:
        return None
    digits = str(gtin)
    best: str | None = None
    best_len = -1
    for prefix, vendor in GTIN_PREFIX_VENDORS.items():
        if digits.startswith(prefix) and len(prefix) > best_len:
            best, best_len = vendor, len(prefix)
    return best
