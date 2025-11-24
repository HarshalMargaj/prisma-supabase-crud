"use client";

import { Files, Star, Trash } from "lucide-react";
import React from "react";
import { usePathname, useRouter } from "next/navigation";

const SidebarItems = [
	{
		id: 1,
		item: "Models",
		path: "/models",
		icon: <Files size={20} />,
	},
	{
		id: 2,
		item: "Favourites",
		path: "/favourites",
		icon: <Star size={20} />,
	},
	{
		id: 3,
		item: "Trash",
		path: "/trash",
		icon: <Trash size={20} />,
	},
];

interface SidebarProps {
	visible: boolean;
}

const Sidebar = ({ visible }: SidebarProps) => {
	const router = useRouter();
	const pathname = usePathname();

	return (
		<div
			className={`text-white ${
				visible ? "w-[300px]" : "w-[80px]"
			} space-y-5 transition-all ease-in-out duration-500`}
		>
			{visible && (
				<div>
					<div className="text-4xl tracking-widest">CRUD</div>
					<div className="text-xs text-neutral-400">
						Prisma with Supabase
					</div>
				</div>
			)}
			<div className="space-y-2">
				{SidebarItems.map(item => {
					const isActive = pathname === item.path;

					return (
						<div
							onClick={() => router.push(item.path)}
							key={item.id}
							className={`p-2 rounded-md flex cursor-pointer ${
								visible
									? "flex-row text-md items-center gap-4"
									: "flex-col text-xs justify-center items-center gap-2"
							} ${
								isActive
									? "bg-neutral-900"
									: "hover:bg-neutral-300/10"
							}`}
						>
							{item.icon}
							{item.item}
						</div>
					);
				})}
			</div>
		</div>
	);
};

export default Sidebar;
