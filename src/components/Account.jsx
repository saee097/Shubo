import { Link, useNavigate } from "react-router-dom";
import { BsApple } from "react-icons/bs";
import { useFormik } from "formik";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Fimg from "./images/front.jpg";

function Account() {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      confirm_password: "",
      terms: false,
    },

    validate: (values) => {
      const errors = {};

      if (!values.name) errors.name = "Name is required";

      if (!values.email) {
        errors.email = "Email is required";
      } else if (!/\S+@\S+\.\S+/.test(values.email)) {
        errors.email = "Invalid email address";
      }

      if (!values.password) errors.password = "Password is required";

      if (!values.confirm_password) {
        errors.confirm_password = "Confirm password required";
      } else if (values.password !== values.confirm_password) {
        errors.confirm_password = "Passwords do not match";
      }

      if (!values.terms) errors.terms = "Accept terms & conditions";

      return errors;
    },

    onSubmit: (values, { resetForm }) => {
      const users = JSON.parse(localStorage.getItem("users")) || [];

      const emailExists = users.some((user) => user.email === values.email);

      if (emailExists) {
        toast.error("Email already registered");
        return;
      }

      users.push(values);
      localStorage.setItem("users", JSON.stringify(users));

      toast.success("Account created successfully!");

      resetForm();

      setTimeout(() => {
        navigate("/login");
      }, 2000);
    },
  });

  return (
    <>
      <ToastContainer position="top-right" autoClose={2000} />

      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-6">
        <div className="flex flex-col md:flex-row w-full max-w-5xl bg-white shadow-lg rounded-lg overflow-hidden">

          {/* LEFT IMAGE */}
          <div className="md:w-1/2 hidden md:block relative">
            <img
              src={Fimg}
              alt="Signup"
              className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-black/30 flex flex-col justify-center items-start p-6">
              <h2 className="text-white text-3xl font-bold mb-2">
                iPhone 17 Pro – Innovation in Your Hands
              </h2>
              <p className="text-white">
                Blazing speed, stunning design, and cutting-edge tech loved
                by millions globally.
              </p>
            </div>
          </div>

          {/* FORM */}
          <div className="md:w-1/2 w-full flex items-center justify-center">
            <div className="w-full p-8">

              <Link
                to="/"
                className="flex items-center gap-2 pb-4 text-[#AE4343] font-semibold"
              >
                <BsApple size={36} />
                <span className="text-black/80 text-3xl font-semibold">
                  Apple
                </span>
              </Link>

              <h1 className="text-2xl font-semibold pb-2">
                Create an account
              </h1>

              <p className="text-gray-600 pb-4">
                Please enter your details to sign up
              </p>

              <form autoComplete="off" onSubmit={formik.handleSubmit}>

                {/* NAME */}
                <div className="py-2">
                  <label className="block font-medium text-gray-600">
                    Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.name}
                    className="w-full py-2 px-3 border rounded-lg outline-none border-gray-400"
                  />

                  {formik.touched.name && formik.errors.name && (
                    <p className="text-red-500 text-sm mt-1">
                      {formik.errors.name}
                    </p>
                  )}
                </div>

                {/* EMAIL */}
                <div className="py-2">
                  <label className="block font-medium text-gray-600">
                    Email *
                  </label>

                  <input
                    type="email"
                    name="email"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.email}
                    className="w-full py-2 px-3 border rounded-lg outline-none border-gray-400"
                  />

                  {formik.touched.email && formik.errors.email && (
                    <p className="text-red-500 text-sm mt-1">
                      {formik.errors.email}
                    </p>
                  )}
                </div>

                {/* PASSWORD */}
                <div className="py-2">
                  <label className="block font-medium text-gray-600">
                    Password *
                  </label>

                  <input
                    type="password"
                    name="password"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.password}
                    className="w-full py-2 px-3 border rounded-lg outline-none border-gray-400"
                  />

                  {formik.touched.password && formik.errors.password && (
                    <p className="text-red-500 text-sm mt-1">
                      {formik.errors.password}
                    </p>
                  )}
                </div>

                {/* CONFIRM PASSWORD */}
                <div className="py-2">
                  <label className="block font-medium text-gray-600">
                    Confirm Password *
                  </label>

                  <input
                    type="password"
                    name="confirm_password"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.confirm_password}
                    className="w-full py-2 px-3 border rounded-lg outline-none border-gray-400"
                  />

                  {formik.touched.confirm_password &&
                    formik.errors.confirm_password && (
                      <p className="text-red-500 text-sm mt-1">
                        {formik.errors.confirm_password}
                      </p>
                    )}
                </div>

                {/* TERMS */}
                <div className="flex items-center mt-3">
                  <input
                    type="checkbox"
                    name="terms"
                    onChange={formik.handleChange}
                    checked={formik.values.terms}
                    className="h-4 w-4"
                  />

                  <label className="pl-2 text-gray-600">
                    Accept terms & conditions
                  </label>
                </div>

                {formik.touched.terms && formik.errors.terms && (
                  <p className="text-red-500 text-sm mt-1">
                    {formik.errors.terms}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full mt-4 py-3 bg-[#AE4343] hover:bg-[#AE4343]/90 text-white rounded-lg font-semibold cursor-pointer"
                >
                  Create Account
                </button>

              </form>

              <p className="text-center mt-6 text-gray-600">
                Already have an account?
                <Link to="/login" className="text-[#AE4343] ml-1">
                  Login
                </Link>
              </p>

            </div>
          </div>

        </div>
      </div>
    </>
  );
}

export default Account;