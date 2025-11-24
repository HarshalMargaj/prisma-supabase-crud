"use client";

import React, { useState } from "react";
import Navbar from "./_components/Navbar";
import ModelsList from "./_components/ModelsList";
import { useQuery } from "@tanstack/react-query";
import { get } from "@/actions/get-models";

const ModelsPage = () => {
	const [searchQuery, setSearchQuery] = useState<string>("");
	const { data: models } = useQuery({
		queryFn: get,
		queryKey: ["models"],
	});

	const filterData = models?.filter(model =>
		model.name.toLowerCase().includes(searchQuery.toLowerCase())
	);

	return (
		<div className="space-y-5 p-5">
			<Navbar setSearchQuery={setSearchQuery} searchQuery={searchQuery} />
			<ModelsList models={filterData} />
		</div>
	);
};

export default ModelsPage;
