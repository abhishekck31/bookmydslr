from django.apps import AppConfig


class ProductsConfig(AppConfig):
    name = 'products'

    def ready(self):
        # Clear the API response cache whenever catalogue data changes.
        from . import signals
        signals.connect()
