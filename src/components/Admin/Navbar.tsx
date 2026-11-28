import Avatar from "../../assets/icons/userAvatar.png";
import { API_URL } from "../../service/api";

const Navbar = ({ path }: any) => {
  const logout = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    const refreshToken = sessionStorage.getItem("refreshToken");
    const accessToken = sessionStorage.getItem("accessToken");

    try {
      await fetch(`${API_URL}/auth/logout`, {
        method: "POST",
        headers: {
          "Content-type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({ refreshToken }),
      });
    } catch (error) {
      console.error("Logout error:", error);
    }

    sessionStorage.removeItem("user");
    sessionStorage.removeItem("accessToken");
    sessionStorage.removeItem("refreshToken");

    window.location.href = "/";
  };

  return (
    <>
      <div className="flex justify-between items-center bg-white py-3 px-5 shadow-sm">
        <div>{path}</div>
        <button
          onClick={logout}
          className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-gray-100"
        >
          Logout
        </button>
        <div className="flex items-center gap-3">
          <img src={Avatar} alt="admin" className="w-[30px]" />
          <div>
            <p className="text-[13px] font-medium tracking-wide">
              Orlando Laurentinus
            </p>
            <p className="text-[11px] text-gray-400 font-medium">Admin</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
