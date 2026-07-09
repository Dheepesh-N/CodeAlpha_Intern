from django.core.management.base import BaseCommand
from shop.models import Product

class Command(BaseCommand):
    help = 'Seeds the database with premium mock products'

    def handle(self, *args, **kwargs):
        # We delete existing products first to avoid duplicates
        self.stdout.write('Clearing existing product inventory...')
        Product.objects.all().delete()

        products_data = [
            {
                'name': 'AcousticNoise Wireless Headphones',
                'description': 'Studio-grade sound quality with advanced active hybrid noise cancellation. Features a premium leather headband, memory foam earcups, and up to 45 hours of battery life with ultra-fast Type-C charging.',
                'price': 299.99,
                'category': 'audio',
                'image_url': 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800',
                'stock': 12
            },
            {
                'name': 'Quantum Mechanical Keyboard',
                'description': 'An elegant 75% layout mechanical keyboard featuring hot-swappable tactile switches, double-shot PBT keycaps, and a gorgeous customizable south-facing RGB backlighting. Housed in a solid CNC anodized aluminum case.',
                'price': 149.99,
                'category': 'accessories',
                'image_url': 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?q=80&w=800',
                'stock': 8
            },
            {
                'name': 'ErgoMotion Vertical Mouse',
                'description': 'Designed by ergonomic specialists to reduce wrist strain and muscle fatigue. Fits naturally in your hand with a soft-touch grip, a hyper-fast smart scroll wheel, and high-precision adjustable tracking up to 8000 DPI.',
                'price': 89.99,
                'category': 'accessories',
                'image_url': 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=800',
                'stock': 15
            },
            {
                'name': 'Infinity Display 27" Monitor',
                'description': 'Stunning QHD (2560x1440) IPS panel with 165Hz refresh rate and 1ms response time. Perfect color accuracy with 99% sRGB coverage. Built with a sleek near-borderless chassis and height-adjustable ergonomic stand.',
                'price': 449.99,
                'category': 'displays',
                'image_url': 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=800',
                'stock': 5
            },
            {
                'name': 'SuperCharge Wireless Pad',
                'description': 'High-power 15W Qi-certified fast wireless charger. Crafted with a premium bead-blasted aluminum base, a soft non-slip leather top surface, and built-in advanced temperature control protections.',
                'price': 39.99,
                'category': 'chargers',
                'image_url': 'https://images.unsplash.com/photo-1622445262465-2481c4574875?q=80&w=800',
                'stock': 20
            },
            {
                'name': 'NovaBook Pro Ultrabook',
                'description': 'High-performance computing in an ultra-thin 14-inch profile. Equipped with a vivid 3K OLED HDR screen, next-gen high-efficiency processor, 16GB LPDDR5 RAM, and a fast 1TB PCIe NVMe SSD. Finished in space gray.',
                'price': 1299.99,
                'category': 'laptops',
                'image_url': 'https://images.unsplash.com/photo-1496181130204-755241524eab?q=80&w=800',
                'stock': 3
            },
            {
                'name': 'Minimalist Leather Desk Mat',
                'description': 'Protect your desk in style. Handcrafted from premium water-resistant vegan leather. Offers a smooth surface for optimal mouse tracking and a soft natural felt bottom backing to prevent slipping.',
                'price': 49.99,
                'category': 'desk setup',
                'image_url': 'https://images.unsplash.com/photo-1632292224971-0d45778bd364?q=80&w=800',
                'stock': 25
            },
            {
                'name': 'ProStudio Condenser Microphone',
                'description': 'Professional USB condenser microphone for crystal-clear recording, streaming, and conferencing. Features standard cardioid and omnidirectional pickup patterns, an integrated headphone jack, and mute controls.',
                'price': 179.99,
                'category': 'audio',
                'image_url': 'https://images.unsplash.com/photo-1590608897129-79da98d15969?q=80&w=800',
                'stock': 7
            }
        ]

        self.stdout.write('Creating product instances in database...')
        for prod in products_data:
            Product.objects.create(
                name=prod['name'],
                description=prod['description'],
                price=prod['price'],
                category=prod['category'],
                image_url=prod['image_url'],
                stock=prod['stock']
            )

        self.stdout.write(self.style.SUCCESS(f'Successfully seeded {len(products_data)} premium mock products!'))
