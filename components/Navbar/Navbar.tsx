import { Menu, Search } from "lucide-react"
import { Input } from "../ui/input"
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "../ui/sheet"
import { UserButton } from "@clerk/nextjs"
import { SidebarRoutes } from "../SidebarRoutes"
import { Logo } from "../Logo"
import { ToggleTheme } from "../ToggleTheme"


export const Navbar = () => {
    return (
        <div className="flex items-center px-2 gap-x-4 md:px-6 justify-between w-full bg-background border-b h-20">
            <div className="block md:hidden">
                <Sheet>
                    <SheetTrigger className="flex items-center">
                        <Menu />
                    </SheetTrigger>
                    <SheetContent side="left">
                        <SheetTitle>
                            <Logo />
                        </SheetTitle>
                        <SheetDescription>
                        </SheetDescription>
                        <SidebarRoutes />
                    </SheetContent>
                </Sheet>
            </div>
            <div className="relative w-75">
                <Input placeholder="Search..." className="rounded-lg" />
                <Search strokeWidth={1} className="absolute top-2 right-2" />
            </div>
            <div className="flex gap-x-2 items-center">
                <ToggleTheme />
                <UserButton />
            </div>
        </div>

    )
}
