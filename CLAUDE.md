# CLAUDE.md

Guidance for Claude Code when working in this repository.

## What this repo is

The standalone **DALI** custom integration (Tridonic/Lunatone DALI-USB dongle),
distributed through HACS / the Home Assistant marketplace. It was previously
developed in Home Assistant Core under `homeassistant/components/dali/` and
synced down with `scripts/sync.py`; it is now maintained here directly. The
integration code lives in `custom_components/dali/` and imports the upstream
`python-dali` / `dali-drivers` libraries.

## Development commands

- Set up a virtualenv and install dev dependencies: `pip install -r requirements-dev.txt`.
- Install the git hooks: `pre-commit install --install-hooks && pre-commit install --hook-type pre-push`.
- Run the full quality gate manually: `pre-commit run --all-files`.
- Checks: `ruff check custom_components`, `ruff format custom_components`,
  `mypy custom_components`, `pytest`.

The ruff ruleset and mypy strict settings in `pyproject.toml` mirror Home
Assistant Core, so code that passed in core keeps passing here. ruff + mypy run
on commit; pytest runs on push.

## Testing

- Tests live in `tests/` and use `pytest-homeassistant-custom-component` for the
  Home Assistant test harness.
- Follow Home Assistant Core's test conventions: type-annotate every test
  parameter, prefer concrete types over `Any`, prefer `pytest.mark.parametrize`
  over duplicated bodies, use Syrupy `.ambr` snapshots, avoid branching in tests.

## Good practices (mirrors Home Assistant Core)

- Keep comments concise and explain *why*, never *what*; no section/divider
  comments.
- Constants used by more than one module go in `const.py`; never import a
  constant from one platform module into another.
- Keep try-clauses as small as possible; prefer direct key access when a key is
  guaranteed to exist.
- This project follows the Open Home Foundation AI Policy: a human must review
  and understand every change. Do not open or comment on issues/PRs
  autonomously.
