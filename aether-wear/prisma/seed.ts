import { PrismaClient, Gender, Size, Role } from '@prisma/client';
import { faker } from '@faker-js/faker';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const PRODUCT_CATEGORIES = [
  { name: 'T-Shirts', slug: 't-shirts', description: 'Classic and modern t-shirts' },
  { name: 'Shirts', slug: 'shirts', description: 'Formal and casual shirts' },
  { name: 'Jeans', slug: 'jeans', description: 'Comfortable denim jeans' },
  { name: 'Jackets', slug: 'jackets', description: 'Stylish outerwear' },
  { name: 'Sneakers', slug: 'sneakers', description: 'Trendy footwear' },
  { name: 'Accessories', slug: 'accessories', description: 'Fashion accessories' },
];

const BRANDS = [
  { name: 'Aether Basics', slug: 'aether-basics' },
  { name: 'Aether Premium', slug: 'aether-premium' },
  { name: 'Aether Sport', slug: 'aether-sport' },
];

const COLORS = ['Black', 'White', 'Navy', 'Grey', 'Beige', 'Blue'];
const SIZES = [Size.XS, Size.S, Size.M, Size.L, Size.XL, Size.XXL];

async function main() {
  console.log('🌱 Starting seed...');

  // Clear existing data
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.review.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.wishlist.deleteMany();
  await prisma.productVariant.deleteMany();
  await prisma.productImage.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.brand.deleteMany();
  await prisma.address.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.account.deleteMany();
  await prisma.session.deleteMany();
  await prisma.user.deleteMany();

  console.log('✅ Cleared existing data');

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10);
  const adminUser = await prisma.user.create({
    data: {
      name: 'Admin User',
      email: 'admin@aetherwear.com',
      password: hashedPassword,
      role: Role.ADMIN,
      emailVerified: new Date(),
    },
  });

  // Create regular users
  const users = await Promise.all(
    Array.from({ length: 10 }).map(async () => {
      const password = await bcrypt.hash('customer123', 10);
      return prisma.user.create({
        data: {
          name: faker.person.fullName(),
          email: faker.internet.email().toLowerCase(),
          password,
          role: Role.CUSTOMER,
          emailVerified: faker.datatype.boolean() ? new Date() : null,
          image: faker.image.avatar(),
        },
      });
    })
  );

  console.log(`✅ Created ${users.length + 1} users`);

  // Create brands
  const brands = await Promise.all(
    BRANDS.map((brand) =>
      prisma.brand.create({
        data: brand,
      })
    )
  );

  console.log(`✅ Created ${brands.length} brands`);

  // Create categories
  const categories = await Promise.all(
    PRODUCT_CATEGORIES.map((category) =>
      prisma.category.create({
        data: category,
      })
    )
  );

  console.log(`✅ Created ${categories.length} categories`);

  // Create products
  const products = await Promise.all(
    Array.from({ length: 100 }).map(async (_, index) => {
      const category = faker.helpers.arrayElement(categories);
      const brand = faker.helpers.arrayElement(brands);
      const name = `${faker.commerce.productAdjective()} ${faker.commerce.productName()}`;
      const price = parseFloat(faker.commerce.price({ min: 500, max: 5000 }));
      const discount = faker.helpers.arrayElement([0, 10, 20, 30, 40, 50]);

      const product = await prisma.product.create({
        data: {
          name,
          slug: `${faker.helpers.slugify(name.toLowerCase())}-${index}`,
          description: faker.commerce.productDescription(),
          price,
          discount,
          sku: `AW-${faker.string.alphanumeric(8).toUpperCase()}`,
          material: faker.helpers.arrayElement(['Cotton', 'Polyester', 'Denim', 'Wool', 'Linen']),
          careInstructions: 'Machine wash cold. Tumble dry low.',
          featured: faker.datatype.boolean({ probability: 0.2 }),
          isNew: faker.datatype.boolean({ probability: 0.3 }),
          stock: faker.number.int({ min: 0, max: 200 }),
          categoryId: category.id,
          brandId: brand.id,
          gender: faker.helpers.arrayElement([Gender.MEN, Gender.WOMEN, Gender.UNISEX]),
        },
      });

      // Create product images
      await Promise.all(
        Array.from({ length: faker.number.int({ min: 1, max: 4 }) }).map((_, imgIndex) =>
          prisma.productImage.create({
            data: {
              url: `https://images.unsplash.com/photo-${faker.number.int({ min: 1600000000000, max: 1700000000000 })}?w=800&h=1000`,
              alt: `${name} - Image ${imgIndex + 1}`,
              isPrimary: imgIndex === 0,
              productId: product.id,
            },
          })
        )
      );

      // Create product variants
      await Promise.all(
        COLORS.slice(0, faker.number.int({ min: 2, max: 4 })).flatMap((color) =>
          SIZES.slice(0, faker.number.int({ min: 3, max: 6 })).map((size) =>
            prisma.productVariant.create({
              data: {
                productId: product.id,
                color,
                size,
                stock: faker.number.int({ min: 0, max: 50 }),
              },
            })
          )
        )
      );

      return product;
    })
  );

  console.log(`✅ Created ${products.length} products with images and variants`);

  // Create reviews
  const reviews = await Promise.all(
    Array.from({ length: 200 }).map(() => {
      const user = faker.helpers.arrayElement(users);
      const product = faker.helpers.arrayElement(products);

      return prisma.review.create({
        data: {
          userId: user.id,
          productId: product.id,
          rating: faker.number.int({ min: 3, max: 5 }),
          title: faker.lorem.sentence(),
          comment: faker.lorem.paragraph(),
          verified: faker.datatype.boolean({ probability: 0.7 }),
          helpful: faker.number.int({ min: 0, max: 50 }),
        },
      }).catch(() => null); // Skip if user already reviewed this product
    })
  );

  console.log(`✅ Created ${reviews.filter(Boolean).length} reviews`);

  console.log('🎉 Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

