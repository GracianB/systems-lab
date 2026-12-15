"""Zero-dependency Chameleon link generator for BOB ESPONJA (no AI credits required)."""

from __future__ import annotations

import argparse
from urllib.parse import quote

VALID_SECTORS = ("saas", "fitness", "ecommerce", "fintech", "construction", "ai", "hospitality")
VALID_LANGS = ("es", "en", "it")


def build_chameleon_url(
    base_url: str,
    sector: str = "saas",
    lang: str = "es",
    company: str = "",
) -> str:
    sec = sector if sector in VALID_SECTORS else "saas"
    lng = lang if lang in VALID_LANGS else "es"
    url = f"{base_url.rstrip('/')}/exhibition/customer-success-lab.html?sector={sec}&lang={lng}"
    if company.strip():
        url += f"&company={quote(company.strip())}"
    return url


if __name__ == "__main__":
    p = argparse.ArgumentParser(description="Generate tailored Project Chameleon URLs for BOB")
    p.add_argument("--base", default="https://gracianb.github.io/systems-lab")
    p.add_argument("--sector", default="saas", choices=VALID_SECTORS)
    p.add_argument("--lang", default="es", choices=VALID_LANGS)
    p.add_argument("--company", default="")
    args = p.parse_args()
    print(build_chameleon_url(args.base, args.sector, args.lang, args.company))
