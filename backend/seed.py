from store.models import Product
Product.objects.filter(name='Pantalón cargo').update(name='Pantalón largo')
Product.objects.filter(name='Polo deportivo').delete()
for name, style, cat, price, image in [
    ('Polo básico', 'Casual', 'Todos', 35, '/images/polo-basico.png'),
    ('Jeans', 'Casual', 'Todos', 79, '/images/jeans.png'),
    ('Zapatillas', 'Casual', 'Todos', 119, '/images/zapatillas.png'),
    ('Camisa formal', 'Elegante', 'Hombre', 69, '/images/camisa-formal.png'),
    ('Blazer', 'Elegante', 'Mujer', 149, '/images/blazer.png'),
    ('Short deportivo', 'Deportivo', 'Todos', 49, '/images/short-deportivo.png'),
    ('Pantalón largo', 'Urbano', 'Todos', 89, '/images/pantalon-largo.png'),
    ('Polo oversize', 'Urbano', 'Todos', 49, '/images/polo-oversize.png'),
]:
    Product.objects.filter(name__in=[name, name.replace('ó', 'Ã³').replace('á', 'Ã¡').replace('á', 'Ã¡').replace('í', 'Ã­').replace('é', 'Ã©').replace('ú', 'Ãº')]).update(name=name)
    product, created = Product.objects.get_or_create(name=name, defaults=dict(style=style, category=cat, price=price, stock=20, image=image))
    if not created:
        Product.objects.filter(pk=product.pk).update(style=style, category=cat, price=price, image=image)

for name, style, price, image in [
    ('Blusa', 'Elegante', 79, '/images/blusa.png'),
    ('Pantalón mujer', 'Casual', 99, '/images/pantalon-mujer.png'),
    ('Vestido mujer', 'Elegante', 129, '/images/vestido-mujer.png'),
    ('Zapatillas mujer', 'Deportivo', 119, '/images/zapatillas-mujer.png'),
    ('Polera mujer', 'Casual', 109, '/images/polera-mujer.png'),
    ('Tacones mujer', 'Elegante', 139, '/images/tacones-mujer.png'),
    ('Sandalia mujer', 'Casual', 89, '/images/sandalia-mujer.png'),
]:
    product, created = Product.objects.get_or_create(
        name=name,
        defaults=dict(style=style, category='Mujer', price=price, stock=20, image=image),
    )
    if not created:
        Product.objects.filter(pk=product.pk).update(
            style=style,
            category='Mujer',
            price=price,
            image=image,
        )
