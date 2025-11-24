"use client";

import { create } from "@/actions/create-model";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import React from "react";
import { toast } from "sonner";

const CreateModelForm = () => {
	const queryClient = useQueryClient();

	const { mutateAsync: CreateModelMutation } = useMutation({
		mutationFn: create,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["models"] });
			toast.success("Model has been created successful.");
		},
		onError: error => {
			toast.error(error.message);
		},
	});

	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		const form = e.currentTarget;
		const formData = new FormData(form);
		const name = formData.get("name") as string;
		if (!name) return;

		await CreateModelMutation(name);
		form.reset();
	};

	return (
		<form onSubmit={handleSubmit} className="space-y-4">
			<Input
				type="text"
				placeholder="Enter Model name"
				name="name"
				id="name"
				className="text-white"
				autoComplete="off"
			/>
			<Button type="submit" variant="outline">
				Create Model
			</Button>
		</form>
	);
};

export default CreateModelForm;
