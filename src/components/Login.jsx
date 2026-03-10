
import { Link, useNavigate } from "react-router-dom";
import { BsApple } from "react-icons/bs";
import { useFormik } from "formik";
import { FcGoogle } from "react-icons/fc";
import { ImAppleinc } from "react-icons/im";
import { FaFacebookF } from "react-icons/fa6";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Login() {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },

    validate: (values) => {
      const errors = {};
      if (!values.email) {
        errors.email = "Email is required";
      } else if (!/\S+@\S+\.\S+/.test(values.email)) {
        errors.email = "Email is invalid";
      }

      if (!values.password) {
        errors.password = "Password is required";
      }

      return errors;
    },

    onSubmit: (values, { resetForm }) => {
      const users = JSON.parse(localStorage.getItem("users")) || [];

      const user = users.find(
        (user) =>
          user.email === values.email && user.password === values.password
      );

      if (!user) {
        toast.error("Invalid email or password");
        return;
      }

      toast.success("Successfully login");

      resetForm();

      setTimeout(() => {
        navigate("/");
      }, 1500);
    },
  });

  return (
    <>
      <ToastContainer position="top-right" autoClose={2000} />

      <div className="min-h-screen flex items-center justify-center border border-gray-200 py-6 px-4 sm:px-6 lg:px-8 bg-gray-100">
        <div className="w-full max-w-md bg-white p-6 sm:p-8 rounded-lg border border-gray-100 shadow-lg">
          <Link
            to="/"
            className="flex items-center gap-2 pb-4 text-[#AE4343] font-semibold"
          >
            <BsApple size={36} />
            <span className="text-black/80 text-2xl sm:text-3xl font-semibold">
              Apple
            </span>
          </Link>

          <h1 className="text-xl sm:text-2xl font-semibold pb-2">Login</h1>

          <p className="text-gray-600 text-sm sm:text-base pb-4">
            Please enter your email and password to login
          </p>

          <form autoComplete="off" onSubmit={formik.handleSubmit}>
            <div className="py-2">
              <label
                htmlFor="email"
                className="block font-medium text-gray-600"
              >
                Email <span className="text-[#AE4343]">*</span>
              </label>

              <input
                type="email"
                id="email"
                name="email"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.email}
                className="w-full py-2 px-3 border rounded-lg outline-none border-gray-500 bg-white/50 sm:py-3 sm:px-4"
              />

              {formik.touched.email && formik.errors.email && (
                <p className="text-[#AE4343] text-sm mt-1">
                  {formik.errors.email}
                </p>
              )}
            </div>

            <div className="py-2">
              <label
                htmlFor="password"
                className="block font-medium text-gray-600"
              >
                Password <span className="text-[#AE4343]">*</span>
              </label>

              <input
                type="password"
                id="password"
                name="password"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.password}
                className=" w-full py-2 px-3 border rounded-lg outline-none border-gray-500 bg-white/50 sm:py-3 sm:px-4   "
              />

              {formik.touched.password && formik.errors.password && (
                <p className="text-[#AE4343] text-sm mt-1">
                  {formik.errors.password}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full mt-4 py-2.5 sm:py-3 bg-[#AE4343] hover:bg-[#AE4343]/90 text-white rounded-lg font-semibold text-sm sm:text-base transition cursor-pointer"
            >
              Login
            </button>

            <div className="flex px-8 items-center gap-3 w-full my-4">
              <div className="flex-1 border-t border-gray-200"></div>
              <p className="text-sm ">or Continue with</p>
              <div className="flex-1 border-t border-gray-200"></div>
            </div>

            <button
              type="button"
              className="w-full flex justify-center items-center bg-white/80 mt-4 py-2 gap-2 sm:py-3 border border-gray-200 shadow-sm text-black/90 rounded-lg font-semibold text-sm sm:text-base transition-all duration-300 cursor-pointer"
            >
              <FcGoogle size={25} /> Google
            </button>

            <div className="flex gap-3">
              <button
                type="button"
                className="w-full flex justify-center gap-1 items-center mt-4 py-2 sm:py-3 border border-gray-200 shadow-sm bg-white/80 text-black/90 hover:bg-black/90 hover:text-white rounded-lg font-semibold text-sm sm:text-base transition-all duration-200 cursor-pointer"
              >
                <ImAppleinc size={20} /> Apple
              </button>

              <button
                type="button"
                className="w-full flex gap-1 justify-center bg-white/80 items-center mt-4 py-2 sm:py-3 border border-gray-200 shadow-sm text-black/90 rounded-lg font-semibold text-sm sm:text-base transition-all duration-300 cursor-pointer"
              >
                <FaFacebookF size={20} /> Facebook
              </button>
            </div>
          </form>

          <p className="text-center mt-6 text-gray-600 text-sm sm:text-base">
            Don't have an account?
            <Link to="/account" className="text-[#AE4343] px-1 hover:underline">
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}

export default Login;