"use server";

import { db } from "@/lib/db";
import slugify from "slugify";

export const create = async (name: string) => {
	if (!name) throw new Error("Name is required");

	await db.model.create({
		data: {
			name,
			slug: slugify(name, {
				lower: true,
				replacement: "-",
			}),
		},
	});
};
