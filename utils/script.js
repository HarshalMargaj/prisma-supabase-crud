import { PrismaClient } from "@prisma/client";
import slugify from "slugify";

const prisma = new PrismaClient();

async function main() {
	const models = await prisma.model.findMany();

	await prisma.$transaction(
		models.map(model =>
			prisma.model.update({
				where: { id: model.id },
				data: {
					slug: slugify(model.name, {
						replacement: "-",
						lower: true,
					}),
				},
			})
		)
	);

	console.log("Slugs updated successfully!");
}

main()
	.catch(e => {
		console.error(e);
		process.exit(1);
	})
	.finally(async () => {
		await prisma.$disconnect();
	});
