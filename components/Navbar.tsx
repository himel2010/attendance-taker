import { LogoutButton } from "./logout-button"

import { Separator } from "./ui/separator"
const Navbar = () => {
  return (
    <div>
      <div className="text-right p-3">
        <LogoutButton />
      </div>
      <Separator />
    </div>
  )
}

export default Navbar
