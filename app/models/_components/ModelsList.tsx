"use client";

import React from "react";
import { Model } from "@/lib/generated/prisma";
import Card from "./Card";

interface ModelsListsProps {
	models: Model[] | undefined;
}

const ModelsList = ({ models }: ModelsListsProps) => {
	return (
		<div className="grid grid-cols-4 gap-5 justify-items-center">
			{models?.map((model: Model) => (
				<Card key={model.id} model={model} />
			))}
		</div>
	);
};

export default ModelsList;
