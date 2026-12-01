# pyrefly: ignore [missing-import]
from rest_framework import serializers
from .models import Product, Category, Brand, GlobalDiscount, DurationDiscount, WhatsAppClick

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = '__all__'

class BrandSerializer(serializers.ModelSerializer):
    class Meta:
        model = Brand
        fields = '__all__'

class GlobalDiscountSerializer(serializers.ModelSerializer):
    class Meta:
        model = GlobalDiscount
        fields = '__all__'

class ProductSerializer(serializers.ModelSerializer):
    category_detail = CategorySerializer(source='category', read_only=True)
    brand_detail = BrandSerializer(source='brand', read_only=True)
    final_price = serializers.SerializerMethodField()

    def get_final_price(self, obj):
        # Same maths as Product.final_price, but the active discount is looked
        # up once per request instead of once per product.
        if '_active_discount' not in self.context:
            self.context['_active_discount'] = GlobalDiscount.objects.filter(is_active=True).first()
        price = float(obj.price_per_day)
        discount = self.context['_active_discount']
        if discount:
            price -= price * (float(discount.discount_percentage) / 100)
        return round(price, 2)

    class Meta:
        model = Product
        fields = [
            'id', 'name', 'category', 'category_detail', 'brand', 'brand_detail',
            'price_per_day', 'final_price', 'image_url', 'description', 
            'is_available', 'is_active', 'created_at'
        ]
        read_only_fields = ['id', 'created_at']


class DurationDiscountSerializer(serializers.ModelSerializer):
    class Meta:
        model = DurationDiscount
        fields = ['id', 'min_days', 'max_days', 'discount_percentage', 'label']


class WhatsAppClickSerializer(serializers.ModelSerializer):
    class Meta:
        model = WhatsAppClick
        fields = ['id', 'event_type', 'product', 'product_names', 'cart_total', 'page_url', 'created_at']
        read_only_fields = ['id', 'created_at']
