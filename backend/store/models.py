from django.db import models
from django.contrib.auth.models import User
class Product(models.Model):
    name=models.CharField(max_length=120)
    style=models.CharField(max_length=30)
    category=models.CharField(max_length=30)
    size=models.CharField(max_length=10,default='M')
    color=models.CharField(max_length=30,default='Negro')
    price=models.DecimalField(max_digits=10,decimal_places=2)
    stock=models.PositiveIntegerField(default=10)
    image=models.URLField(blank=True)
    def __str__(self): return self.name
class Order(models.Model):
    user=models.ForeignKey(User,on_delete=models.PROTECT)
    total=models.DecimalField(max_digits=12,decimal_places=2,default=0)
    created=models.DateTimeField(auto_now_add=True)
    status=models.CharField(max_length=30,default='Pendiente')
class Line(models.Model):
    order=models.ForeignKey(Order,on_delete=models.CASCADE,related_name='lines')
    product=models.ForeignKey(Product,on_delete=models.PROTECT)
    quantity=models.PositiveIntegerField()
    price=models.DecimalField(max_digits=10,decimal_places=2)
