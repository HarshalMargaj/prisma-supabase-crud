import React from "react";

interface pageProps {
	params: {
		slug: string;
	};
}

const page = async ({ params }: pageProps) => {
	const resolved_params = await params;
	console.log(resolved_params);
	return (
		<div className="flex items-center justify-center text-9xl text-white mt-10">
			{resolved_params.slug}
		</div>
	);
};

export default page;
