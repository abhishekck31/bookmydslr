from django.db.models.signals import post_delete, post_save

from .cache import bump_version
from .models import Brand, Category, DurationDiscount, GlobalDiscount, Product

CATALOGUE_MODELS = (Product, Category, Brand, GlobalDiscount, DurationDiscount)


def connect():
    for model in CATALOGUE_MODELS:
        post_save.connect(bump_version, sender=model, dispatch_uid=f"api-cache-save-{model.__name__}")
        post_delete.connect(bump_version, sender=model, dispatch_uid=f"api-cache-delete-{model.__name__}")
