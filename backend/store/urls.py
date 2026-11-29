from django.urls import path
from django.contrib import admin
from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.db import transaction, IntegrityError
from rest_framework.decorators import api_view,permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework_simplejwt.views import TokenObtainPairView,TokenRefreshView
from .models import Product,Order,Line
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from decimal import Decimal
import requests,os
@api_view(['GET'])
def products(r): return Response(list(Product.objects.all().values()))
@api_view(['POST'])
def register(r):
    try:
        u=str(r.data['username']).strip(); p=r.data['password']; validate_password(p)
        if not u: raise ValueError()
        User.objects.create_user(username=u,password=p)
        return Response({'ok':True},status=201)
    except (KeyError,ValueError,ValidationError,IntegrityError): return Response({'error':'Usuario inválido, existente o contraseña débil'},status=400)
@api_view(['POST'])
def recommend(r):
    try: budget=Decimal(str(r.data['budget'])); assert budget.is_finite() and budget>0
    except Exception: return Response({'error':'Presupuesto inválido'},status=400)
    qs=Product.objects.filter(stock__gt=0,price__lte=budget)
    if r.data.get('category') not in ('Todos',None): qs=qs.filter(category__in=[r.data['category'],'Todos'])
    rows=list(qs.values()); query=str(r.data.get('style','Casual'))
    if not rows:return Response([])
    matrix=TfidfVectorizer().fit_transform([query]+[f"{p['style']} {p['name']} {p['category']}" for p in rows]); scores=cosine_similarity(matrix[0:1],matrix[1:])[0]
    return Response([rows[i] for i in sorted(range(len(rows)),key=lambda i:-scores[i]) if scores[i]>0][:8])
@api_view(['GET','POST'])
@permission_classes([IsAuthenticated])
def orders(r):
    if r.method=='GET':return Response(list(Order.objects.filter(user=r.user).values()))
    try:
        with transaction.atomic():
            items=r.data['items']; assert isinstance(items,list) and items
            order=Order.objects.create(user=r.user)
            for item in items:
                q=int(item['quantity']); p=Product.objects.select_for_update().get(pk=item['id'])
                if q<1 or q>p.stock:raise ValueError('Stock insuficiente')
                p.stock-=q;p.save(update_fields=['stock']);Line.objects.create(order=order,product=p,quantity=q,price=p.price);order.total+=p.price*q
            order.save();return Response({'id':order.id,'total':order.total},status=201)
    except (KeyError,TypeError,ValueError,AssertionError,Product.DoesNotExist):return Response({'error':'Pedido inválido o stock insuficiente'},status=400)
@api_view(['GET'])
def exchange(r):
    try:
        data=requests.get('https://open.er-api.com/v6/latest/USD',timeout=5).json();return Response({'PEN':data['rates']['PEN']})
    except Exception:return Response({'error':'Servicio externo no disponible'},status=503)
urlpatterns=[path('admin/',admin.site.urls),path('api/products/',products),path('api/register/',register),path('api/token/',TokenObtainPairView.as_view()),path('api/token/refresh/',TokenRefreshView.as_view()),path('api/recommend/',recommend),path('api/orders/',orders),path('api/exchange/',exchange)]
