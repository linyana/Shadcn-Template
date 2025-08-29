"use client";

import * as React from "react";
import { Menu, Search, X } from "lucide-react";
import {
	NavigationMenu,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { Input, Button, Sheet } from "shadcn-plus";
import { Link } from "react-router-dom";
import { useMobile } from "@/hooks";
import { cn } from "@/lib/utils";

export const Header = () => {
	const isMobile = useMobile();
	const [searchValue, setSearchValue] = React.useState("");

	return (
		<header className="w-full sticky top-0 z-50 bg-gradient-to-r from-white/80 via-white/70 to-white/80 backdrop-blur-md shadow-md border-b border-gray-200 transition-all">
			<div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-0">
				<Link
					to="/"
					className="text-2xl font-extrabold tracking-wide text-primary hover:scale-105 transition-transform"
				>
					MyBrand
        </Link>
        
				{!isMobile && (
					<NavigationMenu>
						<NavigationMenuList className="flex gap-1">
							{[
								{ name: "Home", path: "/" },
								{ name: "Product", path: "/products" },
								{ name: "Contact Us", path: "/about" },
							].map((item) => (
								<NavigationMenuItem key={item.name}>
									<NavigationMenuLink asChild>
										<Link
											to={item.path}
											className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-primary transition-colors"
										>
											{item.name}
										</Link>
									</NavigationMenuLink>
								</NavigationMenuItem>
							))}
						</NavigationMenuList>
					</NavigationMenu>
				)}

				<div className="flex items-center gap-3">
					{isMobile ? (
						<Sheet
							trigger={
								<Button
									variant="ghost"
									size="icon"
									className="hover:bg-primary/10 transition-colors"
								>
									<Menu className="h-6 w-6 text-gray-700" />
								</Button>
							}
						>
							<nav className="flex flex-col gap-5 mt-8 px-4">
								{[
									{ name: "Home", path: "/" },
									{ name: "Product", path: "/products" },
									{ name: "Contact Us", path: "/about" },
								].map((item) => (
									<Link
										key={item.name}
										to={item.path}
										className="text-lg font-semibold text-gray-800 hover:text-primary transition-colors"
									>
										{item.name}
									</Link>
								))}

								<div
									className={cn(
										"relative flex items-center rounded-2xl border bg-muted/30 px-3 py-1 mt-4 shadow-inner hover:shadow-lg transition-all focus-within:ring-2 focus-within:ring-primary focus-within:border-primary/50"
									)}
								>
									<Search className="h-5 w-5 text-muted-foreground" />
									<Input
										value={searchValue}
										onChange={(e) => setSearchValue(e.target.value)}
										placeholder="Search..."
										className="border-0 bg-transparent focus-visible:ring-0 flex-1 pl-2 text-sm"
									/>
									{searchValue && (
										<button
											type="button"
											onClick={() => setSearchValue("")}
											className="p-1 text-muted-foreground hover:text-foreground"
										>
											<X className="h-5 w-5" />
										</button>
									)}
								</div>
							</nav>
						</Sheet>
					) : (
						<div className="relative flex items-center w-64 rounded-2xl bg-gradient-to-r from-white/60 via-white/40 to-white/60 border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300 focus-within:shadow-md focus-within:ring-0 px-4 py-1">
							<Search className="h-5 w-5 text-gray-400 mr-2" />
							<Input
								value={searchValue}
								onChange={(e) => setSearchValue(e.target.value)}
								placeholder="Search..."
								className="flex-1 border-0 bg-transparent focus-visible:ring-0 pl-1 text-sm text-gray-700 placeholder-gray-400"
							/>
							{searchValue && (
								<button
									type="button"
									onClick={() => setSearchValue("")}
									className="ml-2 p-1 rounded-full hover:bg-gray-200 transition-colors"
								>
									<X className="h-4 w-4 text-gray-500 hover:text-gray-700" />
								</button>
							)}
						</div>
					)}
				</div>
			</div>
		</header>
	);
};
