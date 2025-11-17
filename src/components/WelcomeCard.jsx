import { FiSmile } from "react-icons/fi";
import { useSelector } from "react-redux";

const WelcomeCard = () => {
  const { user } = useSelector((state) => state.auth);

  const adminMessage =
    "Manage users, track your products, and explore insights in one place.";

  const userMessage =
    "Explore available products, view details, and manage your account easily.";

  return (
    <div
      className="
        bg-white p-6 rounded-2xl shadow-lg border 
        hover:shadow-xl transition-all
      "
    >
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold text-gray-700">
          Welcome {user?.role === "admin" ? "Admin" : "User"}
        </h2>
        <FiSmile size={32} className="text-gray-400" />
      </div>

      <p className="mt-4 text-gray-600 leading-relaxed">
        {user?.role === "admin" ? adminMessage : userMessage}
      </p>
    </div>
  );
};

export default WelcomeCard;
