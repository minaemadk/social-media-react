import Authlayout from "./Layouts/Authlayout";
import Mainlayout from "./Layouts/Mainlayout";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Feed from "./pages/Feed";
import PostDetails from "./pages/PostDatails";
import Nitification from "./pages/Nitification";
import { GestprotectedRoute } from "./components/Gestprotectedroute";
import AuthprotectedRoute from "./components/AuthprotectedRoute";
import { RouterProvider, createBrowserRouter, Link } from "react-router-dom";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <AuthprotectedRoute>
        <Authlayout />
      </AuthprotectedRoute>
    ),
    children: [
      { path: "*", element: <NotFound /> },
      { path: "postDetails/:id", element: <PostDetails /> },
      { path: "Notifications", element: <Nitification /> },
      { path: "profile/:id", element: <Profile /> },
      { path: "profile", element: <Profile /> },
      { index: true, element: <Feed /> },
    ],
  },
  {
    element: (
      <GestprotectedRoute>
        <Mainlayout />
      </GestprotectedRoute>
    ),
    children: [
      { path: "register", element: <Register /> },
      { path: "login", element: <Login /> },
    ],
  },
]);

function NotFound() {
  return (
    <div className="mx-auto max-w-md rounded-3xl border border-stone-200/70 bg-white p-10 text-center shadow-soft">
      <Link
        to="/"
        className="mt-5 inline-block rounded-xl bg-ember-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ember-700"
      >
        Back to feed
      </Link>
      <p className="mt-1 text-sm text-stone-500">
        The link may be broken or the page was removed.
      </p>
      <h1 className="mt-3 text-lg font-semibold text-stone-900">
        This page does not exist
      </h1>
      <p className="font-display text-6xl font-semibold text-ember-600">404</p>
    </div>
  );
}

export default function App() {
  return <RouterProvider router={router} />;
}