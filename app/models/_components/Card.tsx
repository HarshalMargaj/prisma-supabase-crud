"use client";

import React, { useState } from "react";
import { Model } from "@/lib/generated/prisma";
import { File } from "lucide-react";
import { DropdownMenuDemo } from "./MenuDropdown";
import { Input } from "@/components/ui/input";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { update } from "@/actions/update-model";
import { toast } from "sonner";
import Link from "next/link";

interface CardProps {
	model: Model;
}

const Card = ({ model }: CardProps) => {
	const [isEditing, setIsEditing] = useState<boolean>(false);
	const [input, setInput] = useState<string>(model.name);
	const queryClient = useQueryClient();

	const { mutateAsync: updateModelMutation } = useMutation({
		mutationFn: update,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["models"] });
			setIsEditing(false);
			toast.success("Model updated successfully");
		},
		onError: error => toast.error(error.message),
	});

	const updateModel = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		const formData = new FormData(e.currentTarget);
		const name = formData.get("name") as string;

		await updateModelMutation({ id: model.id, name });
	};

	return (
		<Link href={`/models/${model.slug}`}>
			<div className="text-white flex items-center gap-2 border border-neutral-700 rounded-md p-2 w-[250px] cursor-pointer justify-between bg-neutral-800">
				<div className="flex items-center gap-2">
					<div className="border border-neutral-700 p-1 rounded-md shadow-xs text-neutral-400 bg-neutral-400/10 shadow-white/15">
						<File size={20} />
					</div>
					<div>
						{isEditing ? (
							<form onSubmit={updateModel}>
								<Input
									type="text"
									value={input}
									onChange={e => setInput(e.target.value)}
									name="name"
									className="h-6 selection:bg-white/15"
								/>
							</form>
						) : (
							<div>{model.name}</div>
						)}
						<div className="text-neutral-400 text-xs">
							{model.updatedAt.toLocaleString()}
						</div>
					</div>
				</div>
				<DropdownMenuDemo
					modelId={model.id}
					setIsEditing={setIsEditing}
				/>
			</div>
		</Link>
	);
};

export default Card;
