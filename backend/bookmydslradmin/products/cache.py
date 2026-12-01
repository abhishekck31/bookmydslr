"""
Response cache for the public read-only API (products, categories, brands,
duration discounts).

Every cached response is stored under a key that includes a version number.
Saving or deleting any catalogue record bumps the version (see signals.py),
so admin edits show up on the next request; old entries simply expire.
"""
from django.core.cache import caches
from rest_framework.response import Response

CACHE_ALIAS = "api"
VERSION_KEY = "api:version"
TIMEOUT = 60 * 60  # safety net; invalidation normally happens on save


def _cache():
    return caches[CACHE_ALIAS]


def current_version():
    version = _cache().get(VERSION_KEY)
    if version is None:
        version = 1
        _cache().set(VERSION_KEY, version, None)
    return version


def bump_version(**_kwargs):
    """Signal receiver: invalidate every cached API response."""
    c = _cache()
    try:
        c.incr(VERSION_KEY)
    except ValueError:  # key missing (cache cleared or never set)
        c.set(VERSION_KEY, 2, None)


class CachedReadMixin:
    """Cache GET list/retrieve responses of a DRF viewset, keyed by full path."""

    def _cached(self, request, render):
        key = f"api:{current_version()}:{request.get_full_path()}"
        data = _cache().get(key)
        if data is not None:
            return Response(data, headers={"X-API-Cache": "HIT"})
        response = render()
        if response.status_code == 200:
            _cache().set(key, response.data, TIMEOUT)
        response["X-API-Cache"] = "MISS"
        return response

    def list(self, request, *args, **kwargs):
        return self._cached(request, lambda: super(CachedReadMixin, self).list(request, *args, **kwargs))

    def retrieve(self, request, *args, **kwargs):
        return self._cached(request, lambda: super(CachedReadMixin, self).retrieve(request, *args, **kwargs))
