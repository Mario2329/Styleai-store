from django.test import TestCase
from .models import Product
class CatalogTests(TestCase):
    def test_recommend_budget(self):
        Product.objects.create(name='Polo',style='Casual',category='Todos',price=35)
        r=self.client.post('/api/recommend/',{'style':'Casual','category':'Todos','budget':30},content_type='application/json')
        self.assertEqual(r.json(),[])
    def test_order_requires_login(self):
        self.assertEqual(self.client.post('/api/orders/',{},content_type='application/json').status_code,401)
