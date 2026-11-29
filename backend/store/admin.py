from django.contrib import admin
from .models import Product,Order,Line
admin.site.register([Product,Order,Line])
