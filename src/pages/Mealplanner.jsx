import { Link } from "react-router-dom";
import MealPlannerdashboard from "../components/MealPlannerdashboard";
import { useAuth } from "../hook/useAuth";
function Mealplanner() {
  const { isLoggedIn } = useAuth();

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-orange-100 px-4">
        <div className="bg-white p-10 rounded-3xl shadow-xl text-center max-w-md w-full">
          <div className="text-5xl mb-4">🍱</div>
          <h2 className="text-2xl font-bold mb-2">Sign in to plan meals</h2>
          <p className="text-gray-500 mb-6">
            Access your Meal Planner and generate recipes from your pantry.
          </p>
          <Link
            to="/sign-in"
            className="block bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold transition"
          >
            Go to Sign In →
          </Link>
        </div>
      </div>
    );
  }

  return <MealPlannerdashboard />;
}

export default Mealplanner;
