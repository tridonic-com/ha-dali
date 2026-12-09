#!/usr/bin/env bash
# Run the integration test suite when the Home Assistant test harness is
# available; otherwise skip.
#
# The hook is a local convenience that runs on push. The suite needs
# pytest-homeassistant-custom-component, which has no build compatible with the
# target HA release yet (see requirements-dev.txt). When it is absent — a bare
# shell, or a venv that has plain pytest but not the harness — skip rather than
# block the push; CI (.github/workflows/quality.yml) enforces ruff + mypy, and
# the full suite once a compatible harness ships. Exit code 5 ("no tests
# collected") is also treated as success.
set -euo pipefail

if ! python3 -c "import pytest_homeassistant_custom_component" >/dev/null 2>&1; then
  echo "run-pytest: pytest-homeassistant-custom-component not installed — skipping (CI enforces it)."
  echo "            pip install -r requirements-dev.txt to run it locally."
  exit 0
fi

python3 -m pytest "$@" && exit 0
code=$?
if [ "$code" -eq 5 ]; then
  echo "run-pytest: no tests collected yet — skipping."
  exit 0
fi
exit "$code"
