import type { User } from "@supabase/supabase-js"

interface Props {
    user: User;
    signOut: () => void;
}

export const Navbar = ({ user, signOut }: Props) => {
    return (
        <nav className="absolute bottom-0.5 w-full max-w-lg flex items-center justify-between mb-10">
            <div className="flex bg-gray-900 rounded-lg shadow-lg p-2 gap-2">
                <div className="w-12">
                    <img className="rounded-full" src="https://img.daisyui.com/images/profile/demo/yellingcat@192.webp" />
                </div>
                <div>
                    <p className="tracking-wider">
                        {user.email}
                    </p>
                    <button
                        onClick={signOut}
                        className="text-gray-500 hover:text-red-400 text-sm transition tracking-wider cursor-pointer"
                    >
                        SignOut
                    </button>
                </div>
            </div>
        </nav>
    )
}