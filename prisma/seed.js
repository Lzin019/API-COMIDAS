import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Iniciando seed...');

    await prisma.food.deleteMany();

    await prisma.food.createMany({
        data: [
            {
                name: 'Hambúrguer Artesanal',
                description: 'Blend bovino 200g, cheddar e bacon no pão brioche',
                price: 45.0,
                category: 'Lanches',
                available: true,
            },
            {
                name: 'Pizza de Pepperoni',
                description: 'Molho de tomate italiano, muçarela e pepperoni',
                price: 72.5,
                category: 'Pizzas',
                available: true,
            },
            {
                name: 'Fettuccine Alfredo',
                description: 'Massa fresca ao molho de manteiga e parmesão',
                price: 58.0,
                category: 'Massas',
                available: false,
            },
            {
                name: 'Salada Caesar',
                description: 'Alface americana, croutons e molho especial',
                price: 35.0,
                category: 'Saladas',
                available: true,
            },
            {
                name: 'Cheesecake de Frutas Vermelhas',
                description: 'Base de biscoito com creme de queijo e calda',
                price: 28.0,
                category: 'Sobremesas',
                available: true,
            },
        ],
    });

    console.log('✅ Seed concluído!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
