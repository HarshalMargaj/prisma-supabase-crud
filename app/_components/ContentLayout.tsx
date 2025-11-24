"use client";

import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const ContentLayout = ({ children }: { children: React.ReactNode }) => {
	const [visible, setVisible] = useState(true);

	return (
		<div className="flex h-full p-5 gap-5">
			<Sidebar visible={visible} />
			<div className="border border-neutral-700 w-full h-full rounded-lg bg-neutral-900">
				<Navbar setVisible={setVisible} visible={visible} />
				{children}
			</div>
		</div>
	);
};

export default ContentLayout;
